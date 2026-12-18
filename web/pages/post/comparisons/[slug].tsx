import { GetServerSideProps } from 'next';
import PostArticlePage from '../../../src/components/PostArticles/PostArticlePage';
import { getComparison, PostArticle } from '../../../src/lib/postArticles';

// free.surf/post/comparisons/<slug>: one per file in web/content/post/comparisons/.
// There's no comparisons index page: /post/comparisons redirects to the hub.
// Rendered per request (see pages/post/resources.tsx).
type Props = PostArticle & { slug: string };

export default function PostComparisonPage({ meta, body, slug }: Props) {
  return <PostArticlePage meta={meta} body={body} path={`/post/comparisons/${slug}`} />;
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ params, res }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const article = getComparison(slug);
  if (!article) return { notFound: true };
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { ...article, slug } };
};
