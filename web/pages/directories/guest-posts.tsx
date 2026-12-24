import { GetServerSideProps } from 'next';
import DirectoriesLayout, { CONTRIBUTE_URL, Updated } from '../../src/components/DirectoriesSection/DirectoriesLayout';
import ListTable, { ListRow, SourcesTable, StatCards } from '../../src/components/DirectoriesSection/ListTable';
import Faq from '../../src/components/DirectoriesSection/Faq';
import { guestPostSites, GUEST_POSTS_UPDATED, formatUpdated } from '../../src/lib/directories';

type Props = { rows: ListRow[]; updated: string };

const h2 = 'mt-14 text-2xl font-bold tracking-tight';
const prose = 'mt-4 max-w-3xl space-y-4 leading-7 text-gray-700';

export default function GuestPostSitesPage({ rows, updated }: Props) {
  const sourceCount = new Set(rows.flatMap((r) => r.sources)).size;
  return (
    <DirectoriesLayout
      title={`Free Guest Post Sites List: ${rows.length} Blogs That Accept Guest Posts | FreeSurf`}
      description={`A free list of ${rows.length} blogs and publications that accept guest posts, filterable by niche and sorted by domain rating. No sign-up needed.`}
      path="/directories/guest-posts"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Guest post sites</h1>
      <Updated date={formatUpdated(updated)} />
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
        <ListTable rows={rows} exportName="guest-post-sites" tagsLabel="Niche" />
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
        where the source recorded one. To add a site or fix one,{' '}
        <a href={CONTRIBUTE_URL} className="underline underline-offset-2">open a pull request on GitHub</a>, where the
        dataset is maintained in the open.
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

      <h2 className={h2}>Spotting a site worth writing for</h2>
      <div className={prose}>
        <p>
          Domain rating is only the first filter. Before you spend an afternoon on an article, open the site and check
          a few things a number can&apos;t tell you:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Is it still publishing?</strong> Look at the dates on the last five posts. A blog that went quiet a year ago won&apos;t answer.</li>
          <li><strong>Would your customers read it?</strong> A strong site in the wrong niche sends no one who cares about what you do.</li>
          <li><strong>Do people respond?</strong> Comments, shares, or replies to the author on social media are a good sign that real readers exist.</li>
          <li><strong>Does it have real guidelines?</strong> A specific &ldquo;write for us&rdquo; page with topics and standards usually means an editor reads submissions.</li>
          <li><strong>How does it treat links?</strong> If every post is stuffed with unrelated commercial links, a link from it is worth very little and may look bad.</li>
        </ul>
      </div>

      <h2 className={h2}>Your author bio and measuring what comes back</h2>
      <div className={prose}>
        <p>
          Most sites give you a short bio and one link. Write it for readers, not search engines: who you are, what you
          do, and one reason to click, in two or three sentences. Point the link at the most relevant page, not always
          your homepage. A guide that follows on from the article usually gets more clicks.
        </p>
        <p>
          Add a tag to that link when the editor allows it, for example{' '}
          <code className="rounded bg-gray-100 px-1">?utm_source=sitename&amp;utm_medium=guest-post</code>. Over a few
          months you&apos;ll see which publications send readers who stay and sign up, which is the best guide to where
          to pitch next.
        </p>
        <p>
          Pace matters too. A couple of well-placed articles a month, each written properly, is sustainable and looks
          natural. A burst of dozens of thin posts in a week does neither.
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
              q: 'How many guest posts should I write a month?',
              a: 'As many as you can write well, which for most people is one to four. Each one should be good enough that the site would publish it without the link. Volume without quality is the pattern Google looks for in link schemes.',
            },
            {
              q: 'How do I report a dead site or suggest a new one?',
              a: 'Open an issue or pull request on the public GitHub repository (github.com/planting-moon/awesome-backlink-lists), or email support@freesurf.tools with the site and what changed. We update the list in batches.',
            },
          ]}
        />
      </div>
    </DirectoriesLayout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { rows: guestPostSites(), updated: GUEST_POSTS_UPDATED } };
};
