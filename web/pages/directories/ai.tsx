import { GetServerSideProps } from 'next';
import DirectoriesLayout, { CONTRIBUTE_URL, Updated } from '../../src/components/DirectoriesSection/DirectoriesLayout';
import ListTable, { ListRow, SourcesTable, StatCards } from '../../src/components/DirectoriesSection/ListTable';
import Faq from '../../src/components/DirectoriesSection/Faq';
import { directoriesOfType, DIRECTORIES_UPDATED, formatUpdated } from '../../src/lib/directories';

type Props = { rows: ListRow[]; updated: string };

const h2 = 'mt-14 text-2xl font-bold tracking-tight';
const prose = 'mt-4 max-w-3xl space-y-4 leading-7 text-gray-700';

export default function AiDirectoriesPage({ rows, updated }: Props) {
  const free = rows.filter((r) => r.cost === 'free').length;
  const alsoSaas = rows.filter((r) => r.tags?.includes('SaaS Directory')).length;
  return (
    <DirectoriesLayout
      title={`Free AI Directory List: ${rows.length} Sites to List Your AI Tool | FreeSurf`}
      description={`A free list of ${rows.length} AI tool directories, sorted by domain rating, with submission cost, link type and the public lists each one came from. No sign-up needed.`}
      path="/directories/ai"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">AI directories</h1>
      <Updated date={formatUpdated(updated)} />
      <div className={prose}>
        <p>
          AI tool directories are where a lot of people go hunting for something that does one job: transcribing a
          meeting, writing alt text, cleaning up audio. That makes them unusually good at sending visitors who are ready
          to try a product, not just a link. Here are {rows.length} of them, {free} free to submit to.
        </p>
        <p>
          The entries come from public directory lists, credited <a href="#sources" className="underline underline-offset-2">below the table</a>.
          If your tool is also a regular SaaS product, the{' '}
          <a href="/directories/saas" className="underline underline-offset-2">SaaS directories list</a> is worth working
          through too: {alsoSaas} of these sites appear on both.
        </p>
      </div>
      <div className="mt-8">
        <StatCards rows={rows} noun="AI directories" />
      </div>
      <div className="mt-8">
        <ListTable rows={rows} exportName="ai-directories" showLink tagsLabel="Also listed as" />
      </div>

      <h2 id="sources" className={h2}>Sources</h2>
      <div className={prose}>
        <p>
          This is a combined copy of the AI sections of the lists below, with duplicates merged and only the factual
          fields kept. We haven&apos;t reviewed every directory personally, so the cost and link columns are what the
          original authors found when they checked.
        </p>
      </div>
      <div className="mt-6 max-w-xl">
        <SourcesTable rows={rows} />
      </div>
      <p className="mt-4 max-w-3xl text-sm text-gray-500">
        The combined list is kept in a public repository:{' '}
        <a href={CONTRIBUTE_URL} className="underline underline-offset-2">suggest an addition or correction on GitHub</a>.
      </p>

      <h2 className={h2}>What AI directories look for</h2>
      <div className={prose}>
        <p>
          AI directories sort tools by the task they do, not by industry, so the most important field on the form is
          the category. Pick the narrowest one that is honestly true. &ldquo;Meeting notes&rdquo; puts you in front of
          people who need meeting notes; &ldquo;Productivity&rdquo; puts you beside four thousand other tools.
        </p>
        <p>
          Most of them also ask for a pricing label, and visitors filter on it heavily. If you have a genuinely free tier,
          say so. If the free tier is a three-day trial, call it a trial; directories that get complaints about
          mislabelled pricing tend to delist the tool.
        </p>
        <p>
          A short demo helps more here than anywhere else. A 20 to 40 second screen recording of the tool doing the one
          job, with no intro, is what people actually watch. Several of these sites autoplay it on the listing page.
        </p>
      </div>

      <h2 className={h2}>Keeping a listing useful after launch</h2>
      <div className={prose}>
        <p>
          AI tools change faster than most software, and directory visitors notice. A listing that still describes the
          model you used last spring, or a price you dropped, costs you the click. Keep a note of every directory where
          you&apos;re live and revisit the descriptions whenever you ship something people would search for: a new
          input format, a new language, a free tier.
        </p>
        <p>
          Many AI directories also sort by recent activity, upvotes or reviews. Asking a few happy users to leave a review
          on the one or two directories that send you the most visitors does more than updating forty listings nobody
          reads.
        </p>
      </div>

      <h2 className={h2}>Finding out which directories send people</h2>
      <div className={prose}>
        <p>
          Tag the link on each listing with its source, for example{' '}
          <code className="rounded bg-gray-100 px-1">?utm_source=directoryname&amp;utm_medium=directory</code>, where
          the form allows it. After a month or two your analytics will show visits and sign-ups per directory. Expect a
          long tail: a few directories usually account for most of the traffic, and those are the ones worth a featured
          slot if you ever pay for one.
        </p>
        <p>
          If you can&apos;t add a tag, watch referrers instead. Most analytics tools list the referring domain, which
          is enough to tell directories apart.
        </p>
      </div>

      <h2 className={h2}>Questions</h2>
      <div className="mt-6 max-w-3xl">
        <Faq
          items={[
            {
              q: 'Is it worth listing a small AI tool in these directories?',
              a: 'Usually yes, because the cost is low: most listings take ten minutes and many are free. Small single-purpose tools often do better than broad ones, since they are easy to categorise and match a specific search.',
            },
            {
              q: 'Do I need a separate listing for each feature?',
              a: 'No. One listing per product, in the category that describes its main job. Some directories allow secondary categories; use them for genuinely different uses, not to repeat the same tool in every bucket.',
            },
            {
              q: 'How fast do AI directories publish new tools?',
              a: 'It varies from same-day to never. Larger directories with heavy volume often run a paid fast lane and a slow free queue. Submit and move on rather than waiting on any single one.',
            },
            {
              q: 'Should I pay for a featured listing?',
              a: 'Not at first. Submit to the free ones, tag the links, and wait a month or two. If one directory clearly sends visitors who sign up, a paid upgrade there is a reasonable test. Paying for placement on a directory that has never sent you anyone rarely changes that.',
            },
            {
              q: 'Something in the list is wrong. How do I report it?',
              a: 'Open an issue or pull request on the public GitHub repository (github.com/planting-moon/awesome-backlink-lists), or email support@freesurf.tools with the directory name and what changed: pricing, link type, or that it has shut down.',
            },
          ]}
        />
      </div>
    </DirectoriesLayout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { rows: directoriesOfType('AI Directory'), updated: DIRECTORIES_UPDATED } };
};
