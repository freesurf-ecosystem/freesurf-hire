// Reads the free.surf/post articles from web/content/post/ at build time.
// Server-only (fs): call it from getStaticProps/getStaticPaths, never a component.
//
// Each file starts with a JSON comment, then the article body as HTML:
//   <!--{"title": "...", "description": "...", "published": "2026-12-17", "updated": "2026-12-17"}-->
//
// House rule: every article is written from scratch, 1,000+ words, with its own
// structure. No shared sections, verdict boxes or FAQs; a comparison table is
// the only element pages may have in common. Check competitor prices on the
// vendor's own site and say when.

import fs from 'fs';
import path from 'path';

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

const ROOT = path.join(process.cwd(), 'content', 'post');

function read(file: string): PostArticle {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^\s*<!--(\{[\s\S]*?\})-->\s*/);
  if (!m) throw new Error(`${file}: missing the JSON comment at the top`);
  return { meta: JSON.parse(m[1]), body: raw.slice(m[0].length) };
}

export function getComparisonSlugs(): string[] {
  return fs
    .readdirSync(path.join(ROOT, 'comparisons'))
    .filter((n) => n.endsWith('.html'))
    .map((n) => n.replace(/\.html$/, ''))
    .sort();
}

export function getComparison(slug: string): PostArticle | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(ROOT, 'comparisons', `${slug}.html`);
  return fs.existsSync(file) ? read(file) : null;
}

export function getResourcesHub(): PostArticle {
  return read(path.join(ROOT, 'resources.html'));
}
