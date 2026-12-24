#!/usr/bin/env node
// Copies the directory and guest-post lists into web/content/directories/,
// keeping only factual fields (name, URL, type, domain rating, cost, link type, and
// the public lists each entry was found on, which the pages credit as sources).
// Descriptions and notes are left out: many quote other directory sites.
//
// Source: planting-moon-services/public/data (itself synced from awesome-launch-list).
// Run: node scripts/content/sync-directories.mjs [path-to-data-folder]

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = process.argv[2] || 'C:/Code/x^services/planting-moon-services/public/data';
const OUT = path.join(WEB, 'content', 'directories');

const cost = (v) => {
  const s = Array.isArray(v) ? v.join(',') : String(v || '');
  if (s.includes('free') && s.includes('paid')) return 'freemium';
  return ['free', 'paid', 'freemium'].includes(s) ? s : 'unknown';
};
const link = (v) => (v === 'dofollow' || v === 'nofollow' ? v : 'unknown');
// Some source names were recorded without a domain ending.
const SOURCE_FIX = { bloggingtriggers: 'bloggingtriggers.com', instalinko: 'instalinko.com', makeblogging: 'makeblogging.com' };
const sources = (list) => [...new Set((list || []).map((s) => SOURCE_FIX[s] || s).filter(Boolean))];
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

// Dead or hijacked sites that must not come back on the next sync.
const blocklist = JSON.parse(fs.readFileSync(path.join(WEB, 'scripts', 'content', 'directories-blocklist.json'), 'utf8'));
const BLOCKED = new Set(blocklist.hosts);
const isBlocked = (u) => BLOCKED.has(host(u)) || blocklist.urls.some((b) => u.startsWith(b));

// Corrections to source rows (wrong address, rating or type), by host.
const URL_FIX = {
  'viesearch.com': { type: ['SaaS Directory', 'Local Service'] },
  'launchitx.com': { url: 'https://launchitx.com/' },
  'desifounder.com': { url: 'https://desifounder.com/' },
  'rankinpublic.com': { url: 'https://rankinpublic.xyz/', domainRating: 53 },
  'viberank.com': { url: 'https://viberank.dev/', domainRating: 53 },
  'rankanything.com': { url: 'https://www.rankanything.online/', domainRating: 12 },
  'sideprojects.com': { url: 'https://sideprojects.net/', domainRating: 20 },
  'nextgentoolsalt.com': { url: 'https://nextgentools.me/', domainRating: 12 },
  'indieproducts.com': { url: 'https://www.indieproducts.io/', domainRating: 10 },
};

function uniqueBy(rows, key) {
  const seen = new Set();
  return rows.filter((r) => { const k = key(r); if (!k || seen.has(k)) return false; seen.add(k); return true; });
}

const dirs = JSON.parse(fs.readFileSync(path.join(SRC, 'directories.json'), 'utf8'));
// host() is empty for rows whose URL isn't a real address, so those are dropped too.
const extra = JSON.parse(fs.readFileSync(path.join(WEB, 'scripts', 'content', 'directories-extra.json'), 'utf8'));
const rows = [...dirs.directories, ...extra.directories]
  .filter((d) => host(d.url) && !isBlocked(d.url))
  .map((d) => ({ ...d, ...URL_FIX[host(d.url)] }));
const directories = uniqueBy(rows, (d) => d.url.replace(/\/+$/, '').toLowerCase())
  .map((d) => ({
    name: d.name.trim(),
    url: d.url,
    types: d.type || [],
    dr: typeof d.domainRating === 'number' ? d.domainRating : null,
    cost: cost(d.submissionType),
    link: link(d.followType),
    sources: sources(d.listedOn),
  }));

const gp = JSON.parse(fs.readFileSync(path.join(SRC, 'guest-posts.json'), 'utf8'));
const guestPosts = uniqueBy(gp.guestPosts, (g) => `${g.name}|${g.url}`.toLowerCase())
  .map((g) => ({
    name: g.name.trim(),
    url: g.url,
    site: host(g.url),
    niches: g.niche || [],
    dr: typeof g.dr === 'number' ? g.dr : null,
    cost: cost(g.submissionType),
    sources: sources(g.listedOn),
  }));

const updated = [dirs.metadata?.last_updated, extra.last_updated].filter(Boolean).sort().pop() || new Date().toISOString().slice(0, 10);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'directories.json'), JSON.stringify({ updated, directories }));
fs.writeFileSync(path.join(OUT, 'guest-posts.json'), JSON.stringify({ updated: dirs.metadata?.last_updated || updated, guestPosts }));
const count = (t) => directories.filter((d) => d.types.includes(t)).length;
console.log(`directories: ${directories.length} (SaaS ${count('SaaS Directory')}, AI ${count('AI Directory')}); guest posts: ${guestPosts.length}; updated ${updated}`);
