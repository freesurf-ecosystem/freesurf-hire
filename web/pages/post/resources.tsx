import { GetStaticProps } from 'next';
import PostArticlePage from '../../src/components/PostArticles/PostArticlePage';
import { getResourcesHub, PostArticle } from '../../src/lib/postArticles';

// free.surf/post/resources: the hub for Post's comparisons and guides.
// Source: web/content/post/resources.html (list each new article there).
export default function PostResourcesPage({ meta, body }: PostArticle) {
  return <PostArticlePage meta={meta} body={body} path="/post/resources" isHub />;
}

export const getStaticProps: GetStaticProps<PostArticle> = async () => ({ props: getResourcesHub() });
