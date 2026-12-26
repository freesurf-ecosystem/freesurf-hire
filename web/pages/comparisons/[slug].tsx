import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Header from '../../src/components/Layout/Header';
import Footer from '../../src/components/Layout/Footer';
import ArticleStyles from '../../src/components/ArticleStyles';
import { hiringComparisons } from '../../src/data/postContent.generated';
import type { PostArticle } from '../../src/lib/postArticles';

// free.surf/comparisons/<slug>: the hiring network compared with other
// marketplaces, one per file in web/content/hiring/comparisons/.
type Props = PostArticle & { slug: string };

const BASE = 'https://free.surf';

export default function HiringComparisonPage({ meta, body, slug }: Props) {
  const url = `${BASE}/comparisons/${slug}`;
  const c = meta.competitor;
  const title = meta.title || `Free Alternative to ${c} | FreeSurf`;
  const description = `Looking for a free alternative to ${c}? ${c}'s client fees, freelancer fees and subscriptions compared with FreeSurf, a free, open-source hiring network.`;
  const publisher = { '@type': 'Organization', name: 'FreeSurf', url: `${BASE}/` };
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'FreeSurf', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      datePublished: meta.published,
      dateModified: meta.updated || meta.published,
      author: publisher,
      publisher,
      mainEntityOfPage: url,
    },
  ];

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" key="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </Head>
      <Header currentView="browse" />
      <main className="fs-article-page px-4 pb-16 pt-10 sm:px-6">
        <div className="mx-auto max-w-[760px]">
          <article className="fs-article" dangerouslySetInnerHTML={{ __html: body }} />
        </div>
      </main>
      <Footer />
      <ArticleStyles />
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ params, res }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  if (!Object.prototype.hasOwnProperty.call(hiringComparisons, slug)) return { notFound: true };
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { ...hiringComparisons[slug], slug } };
};
