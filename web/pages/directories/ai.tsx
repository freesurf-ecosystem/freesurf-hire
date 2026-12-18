import { GetServerSideProps } from 'next';
import DirectoriesLayout from '../../src/components/DirectoriesSection/DirectoriesLayout';
import ListTable, { ListRow } from '../../src/components/DirectoriesSection/ListTable';
import { directoriesOfType, DIRECTORIES_UPDATED, formatUpdated } from '../../src/lib/directories';

type Props = { rows: ListRow[]; updated: string };

export default function AiDirectoriesPage({ rows, updated }: Props) {
  const free = rows.filter((r) => r.cost === 'free').length;
  return (
    <DirectoriesLayout
      title={`AI Directories: ${rows.length} Sites to List Your AI Tool | FreeSurf`}
      description={`${rows.length} AI tool directories sorted by domain rating, with submission cost and link type, for getting a new AI product in front of people looking for one.`}
      path="/directories/ai"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">AI directories</h1>
      <div className="mt-4 max-w-3xl space-y-4 leading-7 text-gray-700">
        <p>
          AI tool directories are where a lot of people go hunting for something that does one job: transcribing a
          meeting, writing alt text, cleaning up audio. That makes them unusually good at sending visitors who are ready
          to try a product, not just a link. Here are {rows.length} of them, {free} free to submit to.
        </p>
        <p>
          Most of these sites ask for a one-line pitch, a category, pricing (free, freemium or paid) and a screenshot or
          short demo. If your tool is also a regular SaaS product, the{' '}
          <a href="/directories/saas" className="underline underline-offset-2">SaaS directories list</a> is worth
          working through as well. The &ldquo;Also listed as&rdquo; column shows where the two overlap.
        </p>
        <p className="text-sm text-gray-500">
          Domain ratings and link types come from public lists and can change. Data last updated {formatUpdated(updated)}.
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
  return { props: { rows: directoriesOfType('AI Directory'), updated: DIRECTORIES_UPDATED } };
};
