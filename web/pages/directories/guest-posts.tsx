import { GetServerSideProps } from 'next';
import DirectoriesLayout from '../../src/components/DirectoriesSection/DirectoriesLayout';
import ListTable, { ListRow, SourcesTable, StatCards } from '../../src/components/DirectoriesSection/ListTable';
import Faq from '../../src/components/DirectoriesSection/Faq';
import { guestPostSites, DIRECTORIES_UPDATED, formatUpdated } from '../../src/lib/directories';

type Props = { rows: ListRow[]; updated: string };

const h2 = 'mt-14 text-2xl font-bold tracking-tight';
const prose = 'mt-4 max-w-3xl space-y-4 leading-7 text-gray-700';

export default function GuestPostSitesPage({ rows, updated }: Props) {
  const sourceCount = new Set(rows.flatMap((r) => r.sources)).size;
  return (
    <DirectoriesLayout
      title={`Free Guest Post Sites: ${rows.length} Blogs That Accept Guest Posts | FreeSurf`}
      description={`${rows.length} blogs and publications that accept guest posts, filterable by niche, sorted by domain rating, with the public lists each one came from.`}
      path="/directories/guest-posts"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Guest post sites</h1>
      <div className={prose}>
        <p>
          {rows.length} blogs and publications that have said they accept guest posts. Pick your niche from the filter
          to narrow it down; development, marketing and business have the most options, but there are smaller lists for
          design, finance, education, home improvement and more.
        </p>
        <p>
          The sites were gathered from {sourceCount} public guest-posting lists, which are credited{' '}
          <a href="#sources" className="underline underline-offset-2">further down</a>. Some sites in this list
          charge, and policies change often, so treat it as a starting point.
        </p>
      </div>
      <div className="mt-8">
        <StatCards rows={rows} noun="Sites" />
      </div>
      <div className="mt-8">
        <ListTable rows={rows} tagsLabel="Niche" />
      </div>

      <h2 id="sources" className={h2}>Where these sites were found</h2>
      <div className={prose}>
        <p>
          Guest-post lists are everywhere, and most copy from each other. We combined the ones below and merged
          duplicates, so a site recommended by six lists shows up once with all six credited. That count is a decent
          first filter: a site many list-makers kept is more likely to still take submissions.
        </p>
      </div>
      <div className="mt-6 max-w-xl">
        <SourcesTable rows={rows} />
      </div>
      <p className="mt-4 max-w-3xl text-sm text-gray-500">
        Domain ratings come from these lists. The link on each name goes to the site&apos;s submission or contact page
        where the source recorded one. Data last updated {formatUpdated(updated)}.
      </p>

      <h2 className={h2}>Before you pitch</h2>
      <div className={prose}>
        <p>
          Read two or three recent posts on the site and its &ldquo;write for us&rdquo; page. Editors turn down most
          pitches that clearly haven&apos;t done this. Look at how long their posts run, whether they use first person,
          and what they have covered recently, so you don&apos;t suggest an article they published last month.
        </p>
        <p>
          A good pitch is short: the exact headline you want to write, two sentences on why it fits their readers,
          a rough outline, and a link to something you&apos;ve already published. Offer one idea, not five. If they
          like you, they&apos;ll ask what else you have.
        </p>
        <p>
          Be wary of any site that replies with a price list. Paying for a link is against Google&apos;s guidelines,
          and sites that sell posts openly tend to be full of other paid posts, which makes the link worth little anyway.
        </p>
      </div>

      <h2 className={h2}>Questions</h2>
      <div className="mt-6 max-w-3xl">
        <Faq
          items={[
            {
              q: 'Is guest posting still a legitimate way to get backlinks?',
              a: 'Writing a useful article for a site whose readers care about the topic is fine, and the visibility is often worth more than the link. Guest posting at scale purely for links, especially with keyword-stuffed anchor text, is what Google treats as a link scheme.',
            },
            {
              q: 'Why does a site in this list say it does not take guest posts?',
              a: 'Policies change often. Many blogs stop accepting outside posts after getting flooded with low-quality pitches. If a site has closed its submissions, please let us know and we will update the list.',
            },
            {
              q: 'What does the niche column mean?',
              a: 'It is the topic area the source lists filed the site under. Some sites cover several niches; filter by the one closest to what you want to write about.',
            },
            {
              q: 'How do I report a dead site or suggest a new one?',
              a: 'Email support@freesurf.tools with the site and what changed. We update the list in batches.',
            },
          ]}
        />
      </div>
    </DirectoriesLayout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { rows: guestPostSites(), updated: DIRECTORIES_UPDATED } };
};
