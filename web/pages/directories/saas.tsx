import { GetServerSideProps } from 'next';
import DirectoriesLayout, { CONTRIBUTE_URL, Updated } from '../../src/components/DirectoriesSection/DirectoriesLayout';
import ListTable, { ListRow, SourcesTable, StatCards } from '../../src/components/DirectoriesSection/ListTable';
import Faq from '../../src/components/DirectoriesSection/Faq';
import { directoriesOfType, DIRECTORIES_UPDATED, formatUpdated } from '../../src/lib/directories';

type Props = { rows: ListRow[]; updated: string };

const h2 = 'mt-14 text-2xl font-bold tracking-tight';
const prose = 'mt-4 max-w-3xl space-y-4 leading-7 text-gray-700';

export default function SaasDirectoriesPage({ rows, updated }: Props) {
  const free = rows.filter((r) => r.cost === 'free').length;
  const dofollow = rows.filter((r) => r.link === 'dofollow').length;
  const multi = rows.filter((r) => r.sources.length >= 3).length;
  const sourceCount = new Set(rows.flatMap((r) => r.sources)).size;
  return (
    <DirectoriesLayout
      title={`Free SaaS Directory List: ${rows.length} Sites to Submit Your Product | FreeSurf`}
      description={`A free list of ${rows.length} SaaS directories and launch sites, sorted by domain rating, showing which are free to submit to and which give a dofollow link. No sign-up needed.`}
      path="/directories/saas"
    >
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">SaaS directories</h1>
      <Updated date={formatUpdated(updated)} />
      <div className={prose}>
        <p>
          {rows.length} places that list software products, from big launch platforms to small niche catalogues. {free} of
          them are free to submit to, and {dofollow} are known to give a dofollow link. The list starts with the highest
          domain rating, which is where a listing tends to bring the most referral traffic and the strongest link.
        </p>
        <p>
          We didn&apos;t discover these sites ourselves: the list combines {sourceCount} public directory lists and submission services, credited{' '}
          <a href="#sources" className="underline underline-offset-2">below the table</a>, with duplicates merged. The
          Sources column shows where each entry came from.
        </p>
      </div>
      <div className="mt-8">
        <StatCards rows={rows} noun="Directories" />
      </div>
      <div className="mt-8">
        <ListTable rows={rows} exportName="saas-directories" showLink tagsLabel="Also listed as" />
      </div>

      <h2 id="sources" className={h2}>Where this list comes from</h2>
      <div className={prose}>
        <p>
          Almost every entry here came from one of the lists or submission services below. We merged them into one table, removed
          duplicates, and kept only the facts: the site, its domain rating, what it costs to submit and the kind of link
          it gives. Descriptions written by the original list authors are theirs, so we left them out. If you find a
          list useful, the people who made it deserve the visit.
        </p>
      </div>
      <div className="mt-6 max-w-xl">
        <SourcesTable rows={rows} />
      </div>
      <p className="mt-4 max-w-3xl text-sm text-gray-500">
        Domain ratings and link types come from those lists and can drift as sites change. A dash means we don&apos;t
        know yet. Found a dead site or a better one?{' '}
        <a href={CONTRIBUTE_URL} className="underline underline-offset-2">Suggest a change on GitHub</a>, where the
        combined list is maintained in the open.
      </p>

      <h2 className={h2}>Reading the table</h2>
      <div className={prose}>
        <p>
          <strong>Domain rating</strong> is a 0 to 100 score for how strong a site&apos;s own backlink profile is. It
          says nothing about whether anyone browses the directory, so treat it as a tiebreaker, not a verdict. A small
          directory focused on exactly your category can send more sign-ups than a famous one where your listing sinks
          on page forty.
        </p>
        <p>
          <strong>Sources</strong> is the most useful column that isn&apos;t obvious. {multi} directories appear on
          three or more independent lists. When several people who compile these lists all kept the same site, it is
          usually still running, still accepting products, and worth the ten minutes. Sort by <em>Most sources
          first</em> to see them.
        </p>
        <p>
          <strong>Cost</strong> is what the list authors recorded. Plenty of &ldquo;free&rdquo; directories also sell
          a faster review or a featured slot, and a few have started charging since they were listed. Check the
          submission page before you fill anything in.
        </p>
      </div>

      <h2 className={h2}>A submission routine that doesn&apos;t eat your week</h2>
      <div className={prose}>
        <p>
          Write the listing once. Keep a short document with your product name, a one-line tagline, a 50-word and a
          150-word description, your pricing model, three categories you fit, a square logo, and three screenshots at
          1280×800. Nearly every form on this list asks for some subset of those, and having them ready turns each
          submission into copy and paste.
        </p>
        <p>
          Then work in small batches. Ten submissions a week is sustainable alongside building the product; a hundred in
          one weekend mostly produces a spreadsheet you stop updating. Track the date you submitted, the email you used,
          and whether the listing went live, because many directories review by hand and take weeks to reply.
        </p>
        <p>
          Add a UTM tag to the link wherever the form lets you, for example{' '}
          <code className="rounded bg-gray-100 px-1">?utm_source=directoryname</code>. After a couple of months your
          analytics will show which few directories actually send people, and those are the ones worth keeping your
          listing fresh on.
        </p>
      </div>

      <h2 className={h2}>Questions</h2>
      <div className="mt-6 max-w-3xl">
        <Faq
          items={[
            {
              q: 'Do SaaS directory backlinks still help SEO?',
              a: 'A handful can. A dofollow link from an established, relevant directory is a legitimate signal, and the listing itself can rank for your product name. What does not work is mass-submitting to hundreds of low-quality sites expecting rankings to jump. Treat directories mainly as a way to be found by people browsing them, with links as a side benefit.',
            },
            {
              q: 'Which directories should I submit to first?',
              a: 'Filter to free directories, sort by most sources, and start with the ones whose categories match your product. Then work down by domain rating. Leave paid placements until you know which free listings bring visitors, so you have something to compare against.',
            },
            {
              q: 'Why do some entries have no domain rating?',
              a: 'The original lists did not record one, or the site was too new to have one. A dash does not mean the directory is bad, only that we do not have the number.',
            },
            {
              q: 'Why is a directory I submitted to not linking back?',
              a: 'Many directories hold submissions in a review queue for weeks, some only publish a listing after you link to them or pay, and some have quietly stopped updating. If nothing has happened after a month, one polite follow-up is reasonable; after that, move on.',
            },
            {
              q: 'Can I suggest a directory or report a dead one?',
              a: 'Yes. Open an issue or pull request on the public GitHub repository linked above the questions (github.com/planting-moon/awesome-backlink-lists), or email support@freesurf.tools. Corrections to cost or link type are especially welcome, since those change most often.',
            },
          ]}
        />
      </div>
    </DirectoriesLayout>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ res }) => {
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return { props: { rows: directoriesOfType('SaaS Directory'), updated: DIRECTORIES_UPDATED } };
};
