// The free.surf/post reading pages. Content lives in web/content/post/ (one
// HTML file per article) and is compiled into src/data/postContent.generated.ts
// by scripts/content/build-post-content.mjs before each build.
//
// House rule: every article is written from scratch, 1,000+ words, with its own
// structure. No shared sections, verdict boxes or FAQs; a comparison table is
// the only element pages may have in common. Check competitor prices on the
// vendor's own site and say when.

import { comparisons, resources } from '../data/postContent.generated';

export interface PostArticleMeta {
  title: string;
  description: string;
  published?: string;
  updated?: string;
}

export interface PostArticle {
  meta: PostArticleMeta;
  body: string;
}

export function getComparisonSlugs(): string[] {
  return Object.keys(comparisons).sort();
}

export function getComparison(slug: string): PostArticle | null {
  return Object.prototype.hasOwnProperty.call(comparisons, slug) ? comparisons[slug] : null;
}

export function getResourcesHub(): PostArticle {
  return resources;
}
