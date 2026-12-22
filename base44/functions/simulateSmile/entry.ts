import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Only these treatments can be simulated. The prompt text lives here on the
// server so a caller can never supply or influence the AI prompt itself.
const TREATMENTS = {
  whitening:
    'perfectly whitened, brilliantly white teeth (8-10 shades brighter), natural tooth shape preserved',
  veneers:
    'perfect porcelain veneers, beautifully shaped, uniformly white, even spacing, no chips or gaps, Hollywood smile',
  implants:
    'complete set of teeth with any missing teeth replaced by natural-looking dental implants, full healthy smile',
  full:
    'complete smile makeover: perfectly white, straight, ideally proportioned teeth with flawless porcelain veneers and professional whitening result',
};

const TREATMENT_LABELS = {
  whitening: 'Teeth Whitening',
  veneers: 'Porcelain Veneers',
  implants: 'Dental Implants',
  full: 'Full Smile Makeover',
};

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);

    // AI image generation costs credits, so only a signed-in user may spend them.
    const user = await base44.auth
      .me()
      .catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) {
      return Response.json(
        { error: 'Please sign in before running a smile simulation.' },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const fileUri = typeof body.file_uri === 'string' ? body.file_uri.trim() : '';
    const treatmentId = typeof body.treatment === 'string' ? body.treatment : '';

    if (!fileUri || fileUri.length > 2048) {
      return Response.json({ error: 'A photo is required.' }, { status: 400 });
    }
    if (!TREATMENTS[treatmentId]) {
      return Response.json({ error: 'Unknown treatment.' }, { status: 400 });
    }

    // The upload is a private file_uri. Image generation needs a fetchable URL,
    // so sign it briefly. If signing is unavailable, fall back to the uri itself.
    let referenceUrl = fileUri;
    try {
      const signed = await base44.asServiceRole.integrations.Core.CreateFileSignedUrl({
        file_uri: fileUri,
        expires_in: 300,
      });
      if (signed && signed.signed_url) referenceUrl = signed.signed_url;
    } catch (signError) {
      // Non-fatal: try the raw uri below.
      console.log('Smile simulation: could not sign photo uri', signError.message);
    }

    const analysis = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt:
        "Analyze this dental patient photo. Describe: 1) the person's approximate age range and gender, 2) their skin tone, 3) their hair color and style, 4) the current state of their teeth (color, alignment, any gaps or chips). Be concise and factual. This will be used for a dental smile simulation.",
      file_urls: [fileUri],
      response_json_schema: {
        type: 'object',
        properties: {
          age_range: { type: 'string' },
          gender: { type: 'string' },
          skin_tone: { type: 'string' },
          hair: { type: 'string' },
          current_teeth: { type: 'string' },
        },
      },
    });

    const description = analysis || {};
    const generated = await base44.asServiceRole.integrations.Core.GenerateImage({
      prompt: `Professional dental before/after simulation photo. A realistic portrait photo of a ${description.age_range || 'adult'} ${description.gender || 'person'} with ${description.skin_tone || 'natural'} skin tone and ${description.hair || 'natural'} hair, showing a confident smile with ${TREATMENTS[treatmentId]}. The face should closely match the reference image. Photorealistic, professional dental photography style, soft studio lighting, close-up smile shot. The teeth transformation should be realistic and achievable by modern dentistry.`,
      existing_image_urls: [referenceUrl],
    });

    if (!generated || !generated.url) {
      return Response.json(
        { error: 'The simulation could not be generated. Please try again.' },
        { status: 502 }
      );
    }

    return Response.json({
      result_url: generated.url,
      treatment_label: TREATMENT_LABELS[treatmentId],
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}