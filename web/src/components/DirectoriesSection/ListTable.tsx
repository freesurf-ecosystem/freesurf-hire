import React, { useEffect, useMemo, useState } from 'react';

// A server-rendered list with search, filters, sorting and pages of 50. Every
// row is in the page HTML, so search engines see the whole list; rows that are
// filtered out or on another page are hidden, not removed.

export interface ListRow {
  name: string;
  url: string;
  dr: number | null;
  cost: 'free' | 'paid' | 'freemium' | 'unknown';
  link?: 'dofollow' | 'nofollow' | 'unknown';
  /** Directories: other types it's listed as. Guest posts: niches. */
  tags?: string[];
  /** The public lists this entry was found on. */
  sources: string[];
}

interface Props {
  rows: ListRow[];
  /** File name for downloads, without extension. */
  exportName: string;
  /** Show the follow-type column and filter. */
  showLink?: boolean;
  /** Label for the tags column, e.g. "Niche" or "Also listed as". */
  tagsLabel?: string;
}

const PAGE_SIZE = 50;
const COST_LABEL: Record<ListRow['cost'], string> = { free: 'Free', paid: 'Paid', freemium: 'Free + paid', unknown: '—' };
const LINK_LABEL = { dofollow: 'Dofollow', nofollow: 'Nofollow', unknown: '—' };

export function listStats(rows: ListRow[]) {
  const rated = rows.map((r) => r.dr).filter((d): d is number => d !== null);
  return {
    total: rows.length,
    rated: rated.length,
    avg: rated.length ? Math.round(rated.reduce((a, b) => a + b, 0) / rated.length) : 0,
    max: rated.length ? Math.max(...rated) : 0,
  };
}

export function StatCards({ rows, noun }: { rows: ListRow[]; noun: string }) {
  const s = listStats(rows);
  const cards: [number, string][] = [
    [s.total, `${noun} in the list`],
    [s.rated, 'with a domain rating'],
    [s.avg, 'average domain rating'],
    [s.max, 'highest domain rating'],
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cards.map(([n, label]) => (
        <div key={label} className="flex flex-col-reverse rounded-xl border border-gray-200 px-4 py-3">
          <dt className="text-sm text-gray-600">{label}</dt>
          <dd className="text-2xl font-extrabold tabular-nums">{n}</dd>
        </div>
      ))}
    </dl>
  );
}

function download(name: string, body: string, type: string) {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const csvCell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;

export default function ListTable({ rows, exportName, showLink, tagsLabel }: Props) {
  const [q, setQ] = useState('');
  const [freeOnly, setFreeOnly] = useState(false);
  const [dofollowOnly, setDofollowOnly] = useState(false);
  const [tag, setTag] = useState('');
  const [minSources, setMinSources] = useState(1);
  const [sort, setSort] = useState<'dr' | 'name' | 'sources'>('dr');
  const [page, setPage] = useState(1);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    rows.forEach((r) => r.tags?.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [rows]);
  const maxSources = useMemo(() => Math.max(1, ...rows.map((r) => r.sources.length)), [rows]);

  const sorted = useMemo(
    () =>
      [...rows].sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name);
        if (sort === 'sources') return b.sources.length - a.sources.length || (b.dr ?? -1) - (a.dr ?? -1);
        return (b.dr ?? -1) - (a.dr ?? -1) || a.name.localeCompare(b.name);
      }),
    [rows, sort],
  );

  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return sorted
      .filter((r) => !needle || r.name.toLowerCase().includes(needle) || r.url.toLowerCase().includes(needle))
      .filter((r) => !freeOnly || r.cost === 'free' || r.cost === 'freemium')
      .filter((r) => !dofollowOnly || r.link === 'dofollow')
      .filter((r) => !tag || r.tags?.includes(tag))
      .filter((r) => r.sources.length >= minSources);
  }, [sorted, q, freeOnly, dofollowOnly, tag, minSources]);

  // Back to page 1 whenever the filters or sort change.
  useEffect(() => setPage(1), [q, freeOnly, dofollowOnly, tag, minSources, sort]);

  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const visible = new Set(matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));
  const first = matches.length ? (page - 1) * PAGE_SIZE + 1 : 0;
  const last = Math.min(page * PAGE_SIZE, matches.length);

  const control = 'rounded-lg border border-gray-300 px-3 py-2 text-sm';

  const exportRows = () =>
    matches.map((r) => ({
      name: r.name,
      url: r.url,
      domainRating: r.dr,
      cost: r.cost,
      ...(showLink ? { link: r.link } : {}),
      ...(tagsLabel ? { [tagsLabel]: (r.tags || []).join('; ') } : {}),
      sources: r.sources.join('; '),
    }));
  const downloadCsv = () => {
    const data = exportRows();
    const head = Object.keys(data[0] || { name: '' });
    const lines = [head.map(csvCell).join(','), ...data.map((d) => head.map((k) => csvCell((d as Record<string, unknown>)[k])).join(','))];
    download(`${exportName}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  };
  const downloadJson = () =>
    download(`${exportName}.json`, JSON.stringify({ source: `https://free.surf/directories`, exportedAt: new Date().toISOString(), rows: exportRows() }, null, 2), 'application/json');
  const pager = (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="text-gray-600">
        Showing {first}–{last} of {matches.length}
        {matches.length !== rows.length && ` (filtered from ${rows.length})`}
      </span>
      {pages > 1 && (
        <div className="flex flex-wrap items-center gap-1">
          <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1} className={`${control} disabled:opacity-40`}>
            ← Previous
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              aria-current={n === page ? 'page' : undefined}
              className={`min-w-9 rounded-lg px-2.5 py-2 ${n === page ? 'bg-gray-900 font-semibold text-white' : 'hover:bg-gray-100'}`}
            >
              {n}
            </button>
          ))}
          <button type="button" onClick={() => setPage(page + 1)} disabled={page === pages} className={`${control} disabled:opacity-40`}>
            Next →
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name or site"
          aria-label="Search the list"
          className={`${control} w-full sm:w-64`}
        />
        {tags.length > 0 && tagsLabel && (
          <select value={tag} onChange={(e) => setTag(e.target.value)} aria-label={`Filter by ${tagsLabel.toLowerCase()}`} className={control}>
            <option value="">{tagsLabel}: all</option>
            {tags.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        )}
        <select value={minSources} onChange={(e) => setMinSources(Number(e.target.value))} aria-label="Filter by number of sources" className={control}>
          {Array.from({ length: Math.min(maxSources, 5) }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n === 1 ? 'Any number of sources' : `On ${n}+ source lists`}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort" className={control}>
          <option value="dr">Highest domain rating first</option>
          <option value="sources">Most sources first</option>
          <option value="name">A to Z</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} /> Free to submit
        </label>
        {showLink && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={dofollowOnly} onChange={(e) => setDofollowOnly(e.target.checked)} /> Dofollow only
          </label>
        )}
        <span className="flex gap-2 sm:ml-auto">
          <button type="button" onClick={downloadCsv} disabled={!matches.length} className={`${control} hover:bg-gray-50 disabled:opacity-40`}>Download CSV</button>
          <button type="button" onClick={downloadJson} disabled={!matches.length} className={`${control} hover:bg-gray-50 disabled:opacity-40`}>Download JSON</button>
        </span>
      </div>
      {pager}
      <div className="my-3 overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead className="bg-gray-50 text-left text-gray-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Domain rating</th>
              <th className="px-4 py-3 font-semibold">Cost</th>
              {showLink && <th className="px-4 py-3 font-semibold">Link</th>}
              {tagsLabel && <th className="px-4 py-3 font-semibold">{tagsLabel}</th>}
              <th className="px-4 py-3 font-semibold">Sources</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={`${r.name}|${r.url}`} className={`border-t border-gray-100 ${visible.has(r) ? '' : 'hidden'}`}>
                <td className="px-4 py-2.5">
                  <a href={r.url} target="_blank" rel="noopener nofollow" className="font-medium text-gray-900 underline-offset-2 hover:underline">
                    {r.name}
                  </a>
                </td>
                <td className="px-4 py-2.5 tabular-nums">{r.dr ?? '—'}</td>
                <td className="px-4 py-2.5">{COST_LABEL[r.cost]}</td>
                {showLink && <td className="px-4 py-2.5">{LINK_LABEL[r.link || 'unknown']}</td>}
                {tagsLabel && <td className="px-4 py-2.5 text-gray-600">{r.tags?.join(', ') || '—'}</td>}
                <td className="px-4 py-2.5 text-gray-600">{r.sources.length ? r.sources.join(', ') : '—'}</td>
              </tr>
            ))}
            {matches.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">Nothing matches those filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pager}
    </div>
  );
}

/** Credits the public lists the entries were gathered from, with how many each contributed. */
export function SourcesTable({ rows }: { rows: ListRow[] }) {
  const counts = new Map<string, number>();
  rows.forEach((r) => r.sources.forEach((s) => counts.set(s, (counts.get(s) || 0) + 1)));
  const list = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-gray-50 text-left text-gray-700">
          <tr>
            <th className="px-4 py-3 font-semibold">Source list</th>
            <th className="px-4 py-3 font-semibold">Entries in this list found there</th>
          </tr>
        </thead>
        <tbody>
          {list.map(([site, n]) => (
            <tr key={site} className="border-t border-gray-100">
              <td className="px-4 py-2.5">
                <a href={`https://${site}`} target="_blank" rel="noopener" className="underline underline-offset-2">{site}</a>
              </td>
              <td className="px-4 py-2.5 tabular-nums">{n}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
