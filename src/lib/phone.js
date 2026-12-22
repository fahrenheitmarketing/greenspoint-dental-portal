export const PHONE_DISPLAY = '(281) 876-2278';
export const PHONE_TEL = 'tel:+12818762278';

/**
 * Some long-form article records still hold an older phone number that can no
 * longer be rewritten in place: their content field is above the storage limit
 * for a single write. Normalize the number when rendering so no stale number
 * ever reaches a visitor.
 */
export function normalizePhone(text) {
  if (typeof text !== 'string') return text;
  return text.split('823-9987').join('876-2278').split('8239987').join('8762278');
}