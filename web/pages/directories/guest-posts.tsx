import { GetServerSideProps } from 'next';
import DirectoriesLayout from '../../src/components/DirectoriesSection/DirectoriesLayout';
import ListTable, { ListRow } from '../../src/components/DirectoriesSection/ListTable';
import { guestPostSites, DIRECTORIES_UPDATED, formatUpdated } from '../../src/lib/directories';

type Props = { rows: ListRow[]; updated: string };

export default function GuestPostSitesPage({ rows, updated }: Props) {
  return (
    <DirectoriesLayout
      title={`Free Guest Post Sites: ${rows.length} Blogs That Accept Guest Posts | FreeSurf`}
      description={`${rows.length} blogs and publications that accept guest posts, filterable by niche and sorted by domain rating.`}
      path="/directories/guest-posts"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Guest post sites</h1>
      <div className="mt-4 max-w-3xl space-y-4 leading-7 text-gray-700">
        <p>
          {rows.length} blogs and publications that have said they accept guest posts. Pick your niche from the filter
          to narrow it down; development, marketing and business have the most options, but there are smaller lists for
          design, finance, education, home improvement and more.
        </p>
        <p>
          Before you pitch, read two or three recent posts on the site and check its &ldquo;write for us&rdquo; page.
          Editors turn down most pitches that clearly haven&apos;t done this. A good pitch names the exact article you
          want to write, why it fits their readers, and links to something you&apos;ve already published.
        </p>
        <p className="text-sm text-gray-500">
          Some sites in this list charge, and policies change often, so treat it as a starting point. Domain ratings come
          from public lists. Data last updated {formatUpdated(updated)}.
        </p>
      </div>
      <div className="mt-8">
        <ListTable rows={rows} tagsLabel="Niche" />
      </div>
    </DirectoriesLayout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { rows: guestPostSites(), updated: DIRECTORIES_UPDATED } };
};
