import React from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import { isPostVisible } from '@/lib/blogVisibility';
import { getHub, hubName, hubPath } from '@/lib/serviceHubs';
import { postPath } from '@/lib/postPaths';

const COPY = {
  en: { heading: 'Keep reading' },
  es: { heading: 'Sigue leyendo' },
};

const isEnglishPost = (post) => !post.title_es && !post.content_es;

// Two posts share a hub when their hub page is the same page.
function sameHub(a, b) {
  const hubA = getHub(a);
  const hubB = getHub(b);
  if (!hubA || !hubB) return false;
  return hubA.kind === hubB.kind && hubPath(hubA, 'en') === hubPath(hubB, 'en');
}

const publishedTime = (post) => new Date(post.published_date || post.created_date).getTime();

export default function PostHubSection({ post, lang = 'en' }) {
  const hub = getHub(post);
  const copy = COPY[lang] || COPY.en;

  const { data: posts = [] } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: () => base44.entities.BlogPost.list('-published_date', 500),
  });

  if (!hub) return null;

  const related = posts
    .filter((candidate) => candidate.slug !== post.slug)
    .filter(isPostVisible)
    .filter((candidate) => (lang === 'es' ? !isEnglishPost(candidate) : isEnglishPost(candidate)))
    .filter((candidate) => sameHub(candidate, post))
    .sort((a, b) => publishedTime(b) - publishedTime(a))
    .slice(0, 3);

  return (
    <section className="border-t border-border bg-muted/40 py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="mb-4 font-heading text-2xl text-foreground md:text-3xl">{copy.heading}</h2>
        <p className="mb-6 font-body text-lg leading-relaxed">
          <Link
            to={hubPath(hub, lang)}
            className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {hubName(hub, lang)}
          </Link>
        </p>
        {related.length > 0 && (
          <ul className="space-y-3">
            {related.map((candidate) => (
              <li key={candidate.id}>
                <Link
                  to={postPath(candidate, lang)}
                  className="group inline-flex items-start gap-2 font-body font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span>{lang === 'es' ? candidate.title_es || candidate.title : candidate.title}</span>
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}