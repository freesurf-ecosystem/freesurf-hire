import { GetServerSideProps } from 'next';
import PostArticlePage from '../../src/components/PostArticles/PostArticlePage';
import { getResourcesHub, PostArticle } from '../../src/lib/postArticles';

// free.surf/post/resources: the hub for Post's comparisons and guides.
// Source: web/content/post/resources.html (list each new article there).
// Rendered per request (OpenNext here has no incremental cache for SSG pages);
// the content is compiled in, so this is cheap, and the CDN caches it.
export default function PostResourcesPage({ meta, body }: PostArticle) {
  return <PostArticlePage meta={meta} body={body} path="/post/resources" isHub />;
}

export const getServerSideProps: GetServerSideProps<PostArticle> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: getResourcesHub() };
};
