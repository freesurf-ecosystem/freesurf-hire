import { services, type ServiceOption } from '../data/services';

// Skill search and "add this too?" suggestions, shared by signup and the dashboard.

/** Matching skills, closest first: exact name, then names starting with the query, then the rest. */
export function searchServices(query: string, exclude: string[], limit = 20): ServiceOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const rank = (name: string) => {
    if (name === q || name === `${q}s`) return 0;
    if (name.startsWith(q)) return 1;
    return ` ${name}`.includes(` ${q}`) ? 2 : 3;
  };
  return services
    .filter((s) => !exclude.includes(s.slug) && s.name.toLowerCase().includes(q))
    .map((s) => ({ s, r: rank(s.name.toLowerCase()) }))
    .sort((a, b) => a.r - b.r)
    .slice(0, limit)
    .map(({ s }) => s);
}

// Words that say nothing about the skill itself.
const FILLER = new Set([
  'and', 'the', 'for', 'with', 'service', 'hour', 'other', 'another', 'general', 'online', 'custom', 'personal',
  'tip', 'advice', 'contractor', 'companie', 'company', 'specialist', 'consultant', 'consultation', 'convert',
]);
// A word in more skills than this ("design", "repair") is too broad to suggest from.
const MAX_SHARED = 15;

const wordsOf = (name: string) =>
  [...new Set(
    name.toLowerCase().split(/[^a-z0-9]+/).map((w) => (w.length > 3 ? w.replace(/(?<!s)s$/, '') : w))
  )].filter((w) => w.length > 2 && !FILLER.has(w));

let index: { words: Map<string, string[]>; count: Map<string, number> } | null = null;
function getIndex() {
  if (index) return index;
  const words = new Map<string, string[]>();
  const count = new Map<string, number>();
  for (const s of services) {
    const w = wordsOf(s.name);
    words.set(s.slug, w);
    w.forEach((x) => count.set(x, (count.get(x) || 0) + 1));
  }
  index = { words, count };
  return index;
}

/** Skills sharing a fairly specific word with ones already picked, newest pick first. */
export function suggestServices(selected: string[], limit = 3): ServiceOption[] {
  const { words, count } = getIndex();
  const found: ServiceOption[] = [];
  // Rarer words count for more, so "logo" outweighs "design".
  const weight = (list: string[]) => list.reduce((sum, w) => sum + 1 / (count.get(w) || 1), 0);
  for (const slug of [...selected].reverse()) {
    const mine = words.get(slug) || [];
    const specific = mine.filter((w) => (count.get(w) || 0) <= MAX_SHARED);
    if (!specific.length) continue;
    const matches = services
      .filter((s) => !selected.includes(s.slug) && !found.includes(s))
      .map((s) => {
        const theirs = words.get(s.slug) || [];
        const shared = theirs.filter((w) => mine.includes(w));
        // How much of their name we already cover, so "Automations" comes before
        // "Industrial Automation Control Systems".
        return { s, shared, fit: weight(shared) / (weight(theirs) || 1) };
      })
      .filter((m) => m.shared.some((w) => specific.includes(w)))
      .sort((x, y) => y.shared.length / words.get(y.s.slug)!.length - x.shared.length / words.get(x.s.slug)!.length
        || y.shared.length - x.shared.length || y.fit - x.fit || x.s.name.length - y.s.name.length);
    for (const m of matches) {
      found.push(m.s);
      if (found.length === limit) return found;
    }
  }
  return found;
}
