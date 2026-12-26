import React from 'react';
import Head from 'next/head';
import PostHeader from './PostHeader';
import PostFooter from './PostFooter';
import ArticleStyles from '../ArticleStyles';
import { pageMeta, type PostArticleMeta } from '../../lib/postArticles';

// Frame for the free.surf/post reading pages (resources hub and articles), in
// the Post section's own header and footer. Each article's body is its own HTML
// file in web/content/post/.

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
  const { title, description } = pageMeta(meta);
  const crumbs = [
    { name: 'FreeSurf', item: `${BASE}/` },
    { name: 'Post', item: `${BASE}/post` },
    { name: 'Resources', item: `${BASE}/post/resources` },
    ...(isHub ? [] : [{ name: title, item: url }]),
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
      headline: title,
      description,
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
        <title>{`${title} | FreeSurf Post`}</title>
        <meta name="description" content={description} />
        <link rel="canonical" key="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content={isHub ? 'website' : 'article'} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </Head>
      <div className="fs-article-page">
        <PostHeader />
        <main className="px-4 pb-16 pt-6 sm:px-6">
          <div className="mx-auto max-w-[760px]">
            <nav className="fs-crumbs" aria-label="Breadcrumb">
              <a href="/post">FreeSurf Post</a>
              {isHub ? ' / Resources' : <> / <a href="/post/resources">Resources</a></>}
            </nav>
            <article className="fs-article" dangerouslySetInnerHTML={{ __html: body }} />
          </div>
        </main>
        <PostFooter />
      </div>
      <ArticleStyles />
    </>
  );
}
