import { GetStaticPaths, GetStaticProps } from 'next';
import PostArticlePage from '../../../src/components/PostArticles/PostArticlePage';
import { getComparison, getComparisonSlugs, PostArticle } from '../../../src/lib/postArticles';

// free.surf/post/comparisons/<slug>, one per file in web/content/post/comparisons/.
// There's no comparisons index page: /post/comparisons redirects to the hub.
type Props = PostArticle & { slug: string };

export default function PostComparisonPage({ meta, body, slug }: Props) {
  return <PostArticlePage meta={meta} body={body} path={`/post/comparisons/${slug}`} />;
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getComparisonSlugs().map((slug) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const article = getComparison(slug);
  return article ? { props: { ...article, slug } } : { notFound: true };
};
