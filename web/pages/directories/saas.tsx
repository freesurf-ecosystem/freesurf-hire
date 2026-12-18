import { GetServerSideProps } from 'next';
import DirectoriesLayout from '../../src/components/DirectoriesSection/DirectoriesLayout';
import ListTable, { ListRow } from '../../src/components/DirectoriesSection/ListTable';
import { directoriesOfType, DIRECTORIES_UPDATED, formatUpdated } from '../../src/lib/directories';

type Props = { rows: ListRow[]; updated: string };

export default function SaasDirectoriesPage({ rows, updated }: Props) {
  const free = rows.filter((r) => r.cost === 'free').length;
  const dofollow = rows.filter((r) => r.link === 'dofollow').length;
  return (
    <DirectoriesLayout
      title={`Free SaaS Directories: ${rows.length} Sites to Submit Your Product | FreeSurf`}
      description={`A list of ${rows.length} SaaS directories and launch sites, sorted by domain rating, with which ones are free to submit to and which give a dofollow link.`}
      path="/directories/saas"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">SaaS directories</h1>
      <div className="mt-4 max-w-3xl space-y-4 leading-7 text-gray-700">
        <p>
          {rows.length} places that list software products, from big launch platforms to small niche catalogues. {free} of
          them are free to submit to, and {dofollow} are known to give a dofollow link. The list starts with the highest
          domain rating, which is where a listing tends to bring the most referral traffic and the strongest link.
        </p>
        <p>
          A practical way to use it: tick <strong>Free to submit</strong>, work down from the top, and keep one
          consistent product description, logo and screenshot set so each submission takes a few minutes. Many sites
          review listings by hand, so expect some to take weeks and a few never to reply.
        </p>
        <p className="text-sm text-gray-500">
          Domain ratings and link types were gathered from public lists and can drift. A dash means we don&apos;t know
          yet. Data last updated {formatUpdated(updated)}.
        </p>
      </div>
      <div className="mt-8">
        <ListTable rows={rows} showLink tagsLabel="Also listed as" />
      </div>
    </DirectoriesLayout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { rows: directoriesOfType('SaaS Directory'), updated: DIRECTORIES_UPDATED } };
};
