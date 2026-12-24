// Server-only loaders for the free.surf/directories lists (data in web/content/directories/,
// refreshed with scripts/content/sync-directories.mjs). Import from getServerSideProps only,
// so the JSON stays out of the client bundle.
import type { ListRow } from '../components/DirectoriesSection/ListTable';
import dirData from '../../content/directories/directories.json';
import guestData from '../../content/directories/guest-posts.json';

type Dir = { name: string; url: string; types: string[]; dr: number | null; cost: ListRow['cost']; link: NonNullable<ListRow['link']>; sources: string[] };
type Guest = { name: string; url: string; niches: string[]; dr: number | null; cost: ListRow['cost']; sources: string[] };

export const DIRECTORIES_UPDATED: string = (dirData as { updated: string }).updated;
export const GUEST_POSTS_UPDATED: string = (guestData as { updated: string }).updated;

export function directoriesOfType(type: string): ListRow[] {
  return ((dirData as { directories: Dir[] }).directories)
    .filter((d) => d.types.includes(type))
    .map((d) => ({ name: d.name, url: d.url, dr: d.dr, cost: d.cost, link: d.link, tags: d.types.filter((t) => t !== type), sources: d.sources }));
}

export function guestPostSites(): ListRow[] {
  return ((guestData as { guestPosts: Guest[] }).guestPosts)
    .map((g) => ({ name: g.name, url: g.url, dr: g.dr, cost: g.cost, tags: g.niches, sources: g.sources }));
}

export function listCounts() {
  return {
    saas: directoriesOfType('SaaS Directory').length,
    ai: directoriesOfType('AI Directory').length,
    guest: guestPostSites().length,
  };
}

export function formatUpdated(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
