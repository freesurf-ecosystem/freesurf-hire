// Country picker options, built from the browser/Node region names so there's
// no list to maintain. Codes are ISO 3166-1 alpha-2, as stored in
// hire_contractor_profiles.country.

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// Codes Intl knows but that aren't countries a person lives in.
const SKIP = new Set(['AA', 'EU', 'EZ', 'QO', 'UN', 'XA', 'XB', 'ZZ']);

let cached: { code: string; name: string }[] | null = null;

export function countryOptions(): { code: string; name: string }[] {
  if (cached) return cached;
  const names = new Intl.DisplayNames(['en'], { type: 'region' });
  const out: { code: string; name: string }[] = [];
  for (const a of LETTERS) {
    for (const b of LETTERS) {
      const code = a + b;
      if (SKIP.has(code)) continue;
      const name = names.of(code);
      if (name && name !== code) out.push({ code, name });
    }
  }
  out.sort((x, y) => x.name.localeCompare(y.name));
  // United States first: zipcode search only works there today.
  const us = out.findIndex((c) => c.code === 'US');
  if (us > 0) out.unshift(...out.splice(us, 1));
  cached = out;
  return out;
}

export function countryName(code: string | null | undefined): string {
  if (!code) return '';
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code;
  } catch {
    return code;
  }
}
