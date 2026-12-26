#!/usr/bin/env node

/**
 * Sitemap generation.
 *
 * Two modes, driven by src/config/seo.json (the same file the app reads for its
 * robots meta tags, so the two can't disagree):
 *
 *   quarantine on (default)  One small public/sitemap.xml containing only the
 *                            static and legal pages. Remote service pages and
 *                            local city/zip pages are excluded because they are
 *                            noindexed in the app.
 *
 *   quarantine off           Also materialises the full local set: one
 *                            sitemap-local-{service}.xml per local service
 *                            (~13,400 city URLs each) plus sitemap-index.xml.
 *                            That is ~7M URLs / ~1.2 GB - only do it when there
 *                            is real inventory behind those pages.
 *
 * Inputs:
 *   - src/data/taxonomy/skills.json     (scope = local | remote | both)
 *   - src/data/taxonomy/locations.json  (state/city pairs, state = abbreviation)
 *   - src/data/taxonomy/states.json     (abbreviation -> name slug)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WEB = path.resolve(__dirname, '..', '..');
const TAX = path.join(WEB, 'src', 'data', 'taxonomy');
const OUT = path.join(WEB, 'public', 'sitemaps');
const BASE = 'https://free.surf';

const seo = JSON.parse(fs.readFileSync(path.join(WEB, 'src', 'config', 'seo.json'), 'utf8'));

fs.mkdirSync(OUT, { recursive: true });

const skills = JSON.parse(fs.readFileSync(path.join(TAX, 'skills.json'), 'utf8')).skills;
const locations = JSON.parse(fs.readFileSync(path.join(TAX, 'locations.json'), 'utf8')).locations;
// Abbreviation -> name slug. The route `/{service}/{state}/{city}` matches the
// state NAME slug (`/handyman/alaska/anchorage/`), NOT the abbreviation. Using
// the raw `l.state` here produced /handyman/ak/anchorage/ for every city, and
// every one of those 307-redirects to the homepage.
const states = JSON.parse(fs.readFileSync(path.join(TAX, 'states.json'), 'utf8'));
const stateSlugByAbbr = new Map(states.map((s) => [s.abbr.toLowerCase(), s.slug]));

const localServices = skills.filter((s) => s.scope === 'local' || s.scope === 'both');
const remoteServices = skills.filter((s) => s.scope === 'remote');

const today = new Date().toISOString().split('T')[0];

// alternates: [{ lang, href }] for pages that exist in more than one language
// (hreflang, the same scheme as Vaultaire: English unprefixed, others under /<lang>/).
function urlEntry(loc, changefreq, priority, alternates = []) {
  return (
    '  <url>\n' +
    `    <loc>${loc}</loc>\n` +
    alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}"/>\n`).join('') +
    `    <lastmod>${today}</lastmod>\n` +
    `    <changefreq>${changefreq}</changefreq>\n` +
    `    <priority>${priority}</priority>\n` +
    '  </url>\n'
  );
}

function writeUrlset(file, entries, outDir = OUT) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  for (const e of entries) xml += urlEntry(e.loc, e.changefreq, e.priority, e.alternates);
  xml += '</urlset>\n';
  fs.writeFileSync(path.join(outDir, file), xml);
  return entries.length;
}

// Keep in step with POST_LANGS in src/components/PostSection/i18n.ts: [hreflang, path prefix].
const POST_TRANSLATIONS = [
  ['es', 'es'], ['pt-BR', 'pt-br'], ['fr', 'fr'], ['de', 'de'], ['id', 'id'],
  ['ja', 'ja'], ['it', 'it'], ['tr', 'tr'], ['ko', 'ko'], ['ar', 'ar'],
];
const POST_ALTERNATES = [
  { lang: 'en', href: `${BASE}/post` },
  ...POST_TRANSLATIONS.map(([lang, prefix]) => ({ lang, href: `${BASE}/${prefix}/post` })),
  { lang: 'x-default', href: `${BASE}/post` },
];
const POST_PAGES = POST_ALTERNATES.filter((a) => a.lang !== 'x-default');

// Keep in step with INVOICES_LANGS in src/components/InvoicesSection/i18n.ts: [hreflang, path prefix].
const INVOICE_TRANSLATIONS = [['es', 'es'], ['pt-BR', 'pt-br'], ['fr', 'fr'], ['de', 'de'], ['it', 'it']];
const INVOICE_ALTERNATES = [
  { lang: 'en', href: `${BASE}/invoices` },
  ...INVOICE_TRANSLATIONS.map(([lang, prefix]) => ({ lang, href: `${BASE}/${prefix}/invoices` })),
  { lang: 'x-default', href: `${BASE}/invoices` },
];

// ── Static + legal pages ───────────────────────────────────────────────────────
const entries = [
  { loc: `${BASE}/`, changefreq: 'weekly', priority: '1.0' },
  // Tool pages (each served by its own worker or page under free.surf).
  ...INVOICE_ALTERNATES.filter((a) => a.lang !== 'x-default')
    .map((a) => ({ loc: a.href, changefreq: 'weekly', priority: '0.9', alternates: INVOICE_ALTERNATES })),
  ...['links', 'transcriber', 'reader', 'calories'].map((t) => (
    { loc: `${BASE}/${t}`, changefreq: 'weekly', priority: '0.9' })),
  // Post landing in each language (src/components/PostSection/i18n.ts); each lists all versions.
  ...POST_PAGES.map((a) => ({ loc: a.href, changefreq: 'weekly', priority: '0.9', alternates: POST_ALTERNATES })),
  // Post reading pages (web/pages/post/, one comparison per file in web/content/post/comparisons/).
  { loc: `${BASE}/post/resources`, changefreq: 'weekly', priority: '0.6' },
  ...fs.readdirSync(path.join(WEB, 'content', 'post', 'comparisons'))
    .filter((n) => n.endsWith('.html'))
    .map((n) => ({ loc: `${BASE}/post/comparisons/${n.replace(/\.html$/, '')}`, changefreq: 'monthly', priority: '0.6' })),
  // Hiring comparisons (web/pages/comparisons/, one per file in web/content/hiring/comparisons/).
  ...fs.readdirSync(path.join(WEB, 'content', 'hiring', 'comparisons'))
    .filter((n) => n.endsWith('.html'))
    .map((n) => ({ loc: `${BASE}/comparisons/${n.replace(/\.html$/, '')}`, changefreq: 'monthly', priority: '0.7' })),
  // Free directory lists (web/pages/directories/).
  ...['', '/saas', '/ai', '/guest-posts'].map((p) => ({ loc: `${BASE}/directories${p}`, changefreq: 'monthly', priority: '0.6' })),
  { loc: `${BASE}/join-as-contractor`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${BASE}/resources`, changefreq: 'weekly', priority: '0.7' },
  { loc: `${BASE}/support`, changefreq: 'monthly', priority: '0.4' },
  // Legal pages (/privacy, /terms, /eula) are deliberately left out: they carry
  // noindex and add nothing to search, so they shouldn't spend crawl attention.
];

// ── Remote service pages: /{service} ───────────────────────────────────────────
let remoteCount = 0;
if (seo.sitemapIncludeRemoteServices) {
  for (const s of remoteServices) {
    entries.push({ loc: `${BASE}/${s.slug}`, changefreq: 'monthly', priority: '0.6' });
    remoteCount++;
  }
}

const total = writeUrlset('sitemap.xml', entries, path.join(WEB, 'public'));

// ── Local service x city pages (quarantined by default) ────────────────────────
let localTotal = 0;
let localFiles = [];
if (seo.sitemapIncludeLocalPages) {
  let skippedUnknownState = 0;
  for (const s of localServices) {
    const urls = [];
    for (const l of locations) {
      const stateSlug = stateSlugByAbbr.get(String(l.state).toLowerCase());
      if (!stateSlug) {
        skippedUnknownState++;
        continue;
      }
      urls.push(`${BASE}/${s.slug}/${stateSlug}/${l.city}`);
    }
    localTotal += writeUrlset(
      `sitemap-local-${s.slug}.xml`,
      urls.map((loc) => ({ loc, changefreq: 'monthly', priority: '0.6' }))
    );
    localFiles.push(`sitemap-local-${s.slug}.xml`);
  }
  if (skippedUnknownState > 0) {
    console.warn(`  WARNING: skipped ${skippedUnknownState} locations with an unknown state abbreviation`);
  }

  let index = '<?xml version="1.0" encoding="UTF-8"?>\n';
  index += '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const f of ['sitemap.xml', ...localFiles]) {
    index += '  <sitemap>\n';
    index += `    <loc>${BASE}/sitemaps/${f}</loc>\n`;
    index += `    <lastmod>${today}</lastmod>\n`;
    index += '  </sitemap>\n';
  }
  index += '</sitemapindex>\n';
  fs.writeFileSync(path.join(OUT, 'sitemap-index.xml'), index);
}

// ── Compact spec for the app ───────────────────────────────────────────────────
const seoIndex = {
  generated: today,
  quarantine: {
    localPages: !seo.sitemapIncludeLocalPages,
    remoteServicePages: !seo.sitemapIncludeRemoteServices,
  },
  rules: {
    local: '/{service}/{state}/{city}',
    remote: '/{service}',
  },
  counts: {
    localServices: localServices.length,
    remoteServices: remoteServices.length,
    cityPairs: locations.length,
    localCityPages: localTotal,
    remotePages: remoteCount,
    sitemapUrls: total,
  },
  remoteServices: remoteServices.map((s) => s.slug),
  localServices: localServices.map((s) => s.slug),
};
fs.writeFileSync(path.join(TAX, 'seo_index.json'), JSON.stringify(seoIndex, null, 2));

console.log('quarantine local pages:', !seo.sitemapIncludeLocalPages);
console.log('sitemap.xml urls:', total, `(remote service pages: ${remoteCount})`);
console.log('local services:', localServices.length);
console.log('city pairs:', locations.length);
console.log('local service x city pages:', localTotal);
console.log('sitemap files written:', 1 + (seo.sitemapIncludeLocalPages ? localFiles.length + 1 : 0));
