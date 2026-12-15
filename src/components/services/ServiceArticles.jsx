import React from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { isPostVisible } from '@/lib/blogVisibility';
import {
  SUB_SERVICE_KEYS,
  getHub,
  getSubService,
  hubName,
  hubPath,
  serviceArticlesHeading,
  servicePath,
} from '@/lib/serviceHubs';
import { postPath } from '@/lib/postPaths';

const isEnglishPost = (post) => !post.title_es && !post.content_es;

const publishedTime = (post) => new Date(post.published_date || post.created_date).getTime();

// Lists every live post whose hub is this service page. When a sub-service is
// switched to built: true its posts leave this list and its page is linked here.
export default function ServiceArticles({ serviceKey, lang = 'en' }) {
  const { data: posts = [] } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: () => base44.entities.BlogPost.list('-published_date', 500),
  });

  const hubPathForService = servicePath(serviceKey, 'en');

  const articles = posts
    .filter(isPostVisible)
    .filter((post) => (lang === 'es' ? !isEnglishPost(post) : isEnglishPost(post)))
    .filter((post) => hubPath(getHub(post), 'en') === hubPathForService)
    .sort((a, b) => publishedTime(b) - publishedTime(a));

  const builtSubServices = SUB_SERVICE_KEYS.map((key) => getSubService(key)).filter(
    (sub) => sub && sub.parent === serviceKey && sub.built
  );

  if (articles.length === 0 && builtSubServices.length === 0) return null;

  return (
    <section className="border-t border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-8 font-heading text-3xl text-foreground">
          {serviceArticlesHeading(serviceKey, lang)}
        </h2>
        {articles.length > 0 && (
          <div className="grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
            {articles.map((post) => (
              <Link
                key={post.id}
                to={postPath(post, lang)}
                className="font-body text-base text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {lang === 'es' ? post.title_es || post.title : post.title}
              </Link>
            ))}
          </div>
        )}
        {builtSubServices.length > 0 && (
          <ul className="mt-8 space-y-3">
            {builtSubServices.map((sub) => (
              <li key={sub.key}>
                <Link
                  to={hubPath(sub, lang)}
                  className="font-body text-base text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {hubName(sub, lang)}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}