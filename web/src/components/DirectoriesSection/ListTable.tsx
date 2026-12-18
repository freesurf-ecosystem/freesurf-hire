import React, { useMemo, useState } from 'react';

// A server-rendered list with search, filters and sorting. The full table is in
// the page's HTML (so search engines see every row); the controls only reorder
// and hide rows in the browser.

export interface ListRow {
  name: string;
  url: string;
  dr: number | null;
  cost: 'free' | 'paid' | 'freemium' | 'unknown';
  /** Directories: link type. Guest posts: niches. */
  link?: 'dofollow' | 'nofollow' | 'unknown';
  tags?: string[];
}

interface Props {
  rows: ListRow[];
  /** Show the follow-type column and filter. */
  showLink?: boolean;
  /** Label for the tags column, e.g. "Niche" or "Also listed as". */
  tagsLabel?: string;
}

const COST_LABEL: Record<ListRow['cost'], string> = { free: 'Free', paid: 'Paid', freemium: 'Free + paid', unknown: '—' };
const LINK_LABEL = { dofollow: 'Dofollow', nofollow: 'Nofollow', unknown: '—' };

export default function ListTable({ rows, showLink, tagsLabel }: Props) {
  const [q, setQ] = useState('');
  const [freeOnly, setFreeOnly] = useState(false);
  const [dofollowOnly, setDofollowOnly] = useState(false);
  const [tag, setTag] = useState('');
  const [sort, setSort] = useState<'dr' | 'name'>('dr');

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    rows.forEach((r) => r.tags?.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [rows]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows
      .filter((r) => !needle || r.name.toLowerCase().includes(needle) || r.url.toLowerCase().includes(needle))
      .filter((r) => !freeOnly || r.cost === 'free' || r.cost === 'freemium')
      .filter((r) => !dofollowOnly || r.link === 'dofollow')
      .filter((r) => !tag || r.tags?.includes(tag))
      .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : (b.dr ?? -1) - (a.dr ?? -1) || a.name.localeCompare(b.name)));
  }, [rows, q, freeOnly, dofollowOnly, tag, sort]);

  const control = 'rounded-lg border border-gray-300 px-3 py-2 text-sm';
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
            <option value="">All {tagsLabel.toLowerCase()}s</option>
            {tags.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        )}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} /> Free to submit
        </label>
        {showLink && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={dofollowOnly} onChange={(e) => setDofollowOnly(e.target.checked)} /> Dofollow only
          </label>
        )}
        <select value={sort} onChange={(e) => setSort(e.target.value as 'dr' | 'name')} aria-label="Sort" className={control}>
          <option value="dr">Highest domain rating first</option>
          <option value="name">A to Z</option>
        </select>
        <span className="text-sm text-gray-500">{shown.length} of {rows.length}</span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead className="bg-gray-50 text-left text-gray-700">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Domain rating</th>
              <th className="px-4 py-3 font-semibold">Cost</th>
              {showLink && <th className="px-4 py-3 font-semibold">Link</th>}
              {tagsLabel && <th className="px-4 py-3 font-semibold">{tagsLabel}</th>}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={`${r.name}|${r.url}`} className="border-t border-gray-100">
                <td className="px-4 py-2.5">
                  <a href={r.url} target="_blank" rel="noopener nofollow" className="font-medium text-gray-900 underline-offset-2 hover:underline">
                    {r.name}
                  </a>
                </td>
                <td className="px-4 py-2.5 tabular-nums">{r.dr ?? '—'}</td>
                <td className="px-4 py-2.5">{COST_LABEL[r.cost]}</td>
                {showLink && <td className="px-4 py-2.5">{LINK_LABEL[r.link || 'unknown']}</td>}
                {tagsLabel && <td className="px-4 py-2.5 text-gray-600">{r.tags?.join(', ') || '—'}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
