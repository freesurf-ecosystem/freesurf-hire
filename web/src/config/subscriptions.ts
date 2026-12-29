/**
 * Update-subscription lists.
 *
 * These are single-opt-in (no confirmation email), unlike the Feedfree Digest
 * which uses double opt-in and lives in `public.newsletter_signups`.
 *
 * Keep the values in sync with the check constraint on
 * `public.update_subscriptions.list`.
 *
 * `product_updates` is legacy: existing rows may remain in the table, but the
 * list is no longer offered anywhere and no campaigns should be sent to it.
 * Everyone on it should get ecosystem_updates instead.
 */
export const UPDATE_LISTS = {
  ECOSYSTEM: 'ecosystem_updates',
} as const;

export type UpdateList = (typeof UPDATE_LISTS)[keyof typeof UPDATE_LISTS];

export const UPDATE_LIST_LABELS: Record<UpdateList, string> = {
  ecosystem_updates: 'Other FreeSurf products',
};

/** Bump when the wording below changes, so the recorded consent stays auditable. */
export const SUBSCRIPTION_CONSENT_VERSION = '2026.09.17.v1';

export const SUBSCRIPTION_DISCLOSURE =
  'You can unsubscribe at any time using the link in any email.';

/** Feedfree Digest is double opt-in and managed by the feedless app. */
export const FEEDFREE_DIGEST_URL = 'https://feedfree.tech';

/**
 * One-shot handoff from the signup flow to the dashboard.
 *
 * Signup finishes by navigating to /dashboard, so there is no interstitial
 * success screen to report a failed Digest subscription on. The note is written
 * here and read (then cleared) by the dashboard welcome banner.
 */
export const SIGNUP_NOTE_KEY = 'freesurf.signup.note';
