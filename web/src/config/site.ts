// The address search engines should treat as the home of this site. The same
// worker also answers on freesurf.tools until the cutover, so canonicals and
// absolute links use this rather than the request's host.
//
// Not for API calls, OAuth callbacks, email addresses or legal URLs stored with
// consent records: those stay on freesurf.tools (see docs/DOMAIN_SWITCHING.md).
export const SITE_URL = 'https://free.surf';
