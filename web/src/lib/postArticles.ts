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
  /** Comparison articles: the competitor's name. Title and description are built from it. */
  competitor?: string;
  /** Other pages (the hub): written out. */
  title?: string;
  description?: string;
  published?: string;
  updated?: string;
}

/** Meta title (without the " | FreeSurf Post" suffix) and description. Comparison
 *  pages use one fixed pattern so search engines and LLMs can tell what each is. */
export function pageMeta(meta: PostArticleMeta): { title: string; description: string } {
  const c = meta.competitor;
  if (c) {
    return {
      title: `Free Alternative to ${c}`,
      description: `Looking for a free alternative to ${c}? ${c}'s current pricing and plans compared with FreeSurf Post, a free, open-source social media scheduler, including what ${c} still does better.`,
    };
  }
  return { title: meta.title || 'FreeSurf Post', description: meta.description || '' };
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
