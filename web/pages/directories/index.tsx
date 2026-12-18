import { GetServerSideProps } from 'next';
import DirectoriesLayout, { DIRECTORY_LISTS } from '../../src/components/DirectoriesSection/DirectoriesLayout';
import { listCounts } from '../../src/lib/directories';

type Props = { counts: { saas: number; ai: number; guest: number } };

export default function DirectoriesIndexPage({ counts }: Props) {
  const blurbs: Record<string, string> = {
    '/directories/saas': `${counts.saas} sites that list software products, from launch platforms to niche catalogues.`,
    '/directories/ai': `${counts.ai} directories where people look for AI tools.`,
    '/directories/guest-posts': `${counts.guest} blogs and publications that accept guest posts, by niche.`,
  };
  return (
    <DirectoriesLayout
      title="Free Directory and Backlink Lists for Launching a Product | FreeSurf"
      description="Free lists of SaaS directories, AI tool directories and guest post sites, sorted by domain rating, for getting a new product listed and linked. No sign-up needed."
      path="/directories"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Directories</h1>
      <p className="mt-4 max-w-3xl leading-7 text-gray-700">
        Free lists we keep for our own launches at FreeSurf and share so you don&apos;t have to build them yourself. Each
        one is sorted by domain rating and shows whether a site is free to submit to.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {DIRECTORY_LISTS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="block h-full rounded-xl border border-gray-200 p-5 hover:border-gray-400">
              <span className="block text-lg font-semibold">{l.label}</span>
              <span className="mt-1 block text-sm text-gray-600">{blurbs[l.href]}</span>
            </a>
          </li>
        ))}
      </ul>
    </DirectoriesLayout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { counts: listCounts() } };
};
