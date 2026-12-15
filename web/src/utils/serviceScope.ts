import { services } from '../data/services';

const scopeBySlug = new Map(services.map((s) => [s.slug, s.scope]));

/**
 * True when at least one of the services is done in person ("local" or "both").
 * Unknown slugs count as in person, so a missing taxonomy entry never hides a
 * service area that matters.
 */
export function hasInPersonService(slugs: string[] | null | undefined): boolean {
  if (!slugs || slugs.length === 0) return false;
  return slugs.some((slug) => scopeBySlug.get(slug) !== 'remote');
}
