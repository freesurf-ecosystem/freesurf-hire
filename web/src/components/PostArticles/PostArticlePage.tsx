import React from 'react';
import Head from 'next/head';
import ProductHeader from '../ProductLanding/ProductHeader';
import ProductFooter from '../ProductLanding/ProductFooter';
import type { PostArticleMeta } from '../../lib/postArticles';

// Frame for the free.surf/post reading pages (resources hub and articles).
// Only the site chrome is shared; each article's body is its own HTML file in
// web/content/post/.

const BASE = 'https://free.surf';

interface Props {
  meta: PostArticleMeta;
  body: string;
  /** Path on free.surf, e.g. /post/comparisons/free-buffer-alternative */
  path: string;
  isHub?: boolean;
}

export default function PostArticlePage({ meta, body, path, isHub }: Props) {
  const url = `${BASE}${path}`;
  const crumbs = [
    { name: 'FreeSurf', item: `${BASE}/` },
    { name: 'Post', item: `${BASE}/post` },
    { name: 'Resources', item: `${BASE}/post/resources` },
    ...(isHub ? [] : [{ name: meta.title, item: url }]),
  ];
  const ld: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
    },
  ];
  if (!isHub) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.title,
      description: meta.description,
      datePublished: meta.published,
      dateModified: meta.updated || meta.published,
      author: { '@type': 'Organization', name: 'FreeSurf', url: `${BASE}/` },
      publisher: { '@type': 'Organization', name: 'FreeSurf', url: `${BASE}/` },
      mainEntityOfPage: url,
    });
  }

  return (
    <>
      <Head>
        <title>{`${meta.title} | FreeSurf Post`}</title>
        <meta name="description" content={meta.description} />
        <link rel="canonical" key="canonical" href={url} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content={isHub ? 'website' : 'article'} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </Head>
      <div className="fs-article-page">
        <ProductHeader
          brand="FreeSurf Post"
          path="/post"
          logo="/brand/post.svg"
          links={[{ label: 'Resources', href: '/post/resources' }]}
          cta={{ label: 'Sign in / Sign up', href: 'https://post.free.surf/#auth' }}
        />
        <main className="px-4 pb-16 pt-6 sm:px-6">
          <div className="mx-auto max-w-[760px]">
            <nav className="fs-crumbs" aria-label="Breadcrumb">
              <a href="/post">FreeSurf Post</a>
              {isHub ? ' / Resources' : <> / <a href="/post/resources">Resources</a></>}
            </nav>
            <article className="fs-article" dangerouslySetInnerHTML={{ __html: body }} />
          </div>
        </main>
        <ProductFooter
          brand="FreeSurf Post"
          path="/post"
          logo="/brand/post.svg"
          tagline="FreeSurf Post is a free social media scheduler. FreeSurf is an ecosystem of tools supporting a free, open-source contractor network connecting clients and contractors directly. No middleman fees, no subscriptions necessary."
          columns={[
            {
              heading: 'Resources',
              links: [
                { label: 'Comparisons and guides', href: '/post/resources' },
                { label: 'API reference (llms.txt)', href: '/post/llms.txt' },
                { label: 'GitHub', href: 'https://github.com/freesurf-ecosystem/freesurf-post' },
              ],
            },
          ]}
        />
      </div>
      <style jsx global>{`
        .fs-article-page {
          min-height: 100vh;
          background: #fff;
          color: #1d1b18;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .fs-crumbs { font-size: 0.85rem; color: #8a8174; margin: 8px 0 20px; }
        .fs-crumbs a { text-decoration: underline; text-underline-offset: 2px; }
        .fs-article { color: #4a4338; font-size: 1.04rem; line-height: 1.75; }
        .fs-article h1 { color: #1d1b18; font-size: clamp(2rem, 5vw, 2.9rem); line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin: 0 0 16px; }
        .fs-article h2 { color: #1d1b18; font-size: 1.45rem; font-weight: 700; margin: 44px 0 12px; letter-spacing: -0.01em; }
        .fs-article h3 { color: #1d1b18; font-size: 1.1rem; font-weight: 700; margin: 26px 0 8px; }
        .fs-article p { margin: 0 0 18px; }
        .fs-article ul, .fs-article ol { margin: 0 0 18px 22px; }
        .fs-article ul { list-style: disc; }
        .fs-article ol { list-style: decimal; }
        .fs-article li { margin: 6px 0; }
        .fs-article a { color: #1d1b18; text-decoration: underline; text-underline-offset: 2px; }
        .fs-article strong { color: #1d1b18; }
        .fs-article code { font-size: 0.9em; background: #f4f1ec; padding: 1px 5px; border-radius: 4px; }
        .fs-article .post-kicker { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #8a8174; margin-bottom: 12px; }
        .fs-article .post-deck { font-size: 1.15rem; color: #5f5647; }
        .fs-article .post-meta { font-size: 0.85rem; color: #8a8174; padding-bottom: 26px; border-bottom: 1px solid rgba(29,27,24,0.09); margin-bottom: 30px; }
        .fs-article figure { margin: 24px 0 28px; }
        .fs-article figcaption { font-size: 0.85rem; color: #8a8174; margin-top: 8px; }
        .fs-article .table-wrap { overflow-x: auto; border: 1px solid rgba(29,27,24,0.12); border-radius: 12px; }
        .fs-article .compare-table { width: 100%; min-width: 560px; border-collapse: collapse; font-size: 0.92rem; }
        .fs-article .compare-table th, .fs-article .compare-table td { padding: 10px 14px; text-align: left; border-bottom: 1px solid rgba(29,27,24,0.08); vertical-align: top; }
        .fs-article .compare-table th { background: #faf8f4; color: #1d1b18; font-weight: 600; }
        .fs-article .compare-table tr:last-child td { border-bottom: 0; }
        .fs-article .post-cta { background: #1d1b18; color: #fff; border-radius: 18px; padding: 28px; margin-top: 44px; }
        .fs-article .post-cta h2 { color: #fff; margin: 0 0 8px; font-size: 1.3rem; }
        .fs-article .post-cta p { color: rgba(255,255,255,0.8); margin: 0 0 16px; }
        .fs-article .post-cta a { background: #fff; color: #1d1b18; padding: 10px 16px; border-radius: 10px; text-decoration: none; font-weight: 700; display: inline-block; }
        .fs-article .post-ai-note { font-size: 0.9rem; color: #8a8174; margin-top: 28px; }
        .fs-article .article-list { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 14px; }
        .fs-article .article-list li { margin: 0; }
        .fs-article .article-list a { display: block; border: 1px solid rgba(29,27,24,0.12); border-radius: 14px; padding: 18px 20px; text-decoration: none; background: #fff; }
        .fs-article .article-list a:hover { border-color: rgba(29,27,24,0.3); }
        .fs-article .article-list strong { display: block; font-size: 1.05rem; margin-bottom: 4px; }
        .fs-article .article-list span { color: #5f5647; font-size: 0.95rem; }
      `}</style>
    </>
  );
}
