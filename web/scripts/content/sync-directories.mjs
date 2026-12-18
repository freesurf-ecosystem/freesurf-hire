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

function uniqueBy(rows, key) {
  const seen = new Set();
  return rows.filter((r) => { const k = key(r); if (!k || seen.has(k)) return false; seen.add(k); return true; });
}

const dirs = JSON.parse(fs.readFileSync(path.join(SRC, 'directories.json'), 'utf8'));
const directories = uniqueBy(dirs.directories.filter((d) => d.url), (d) => d.url.replace(/\/+$/, '').toLowerCase())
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

const updated = dirs.metadata?.last_updated || new Date().toISOString().slice(0, 10);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'directories.json'), JSON.stringify({ updated, directories }));
fs.writeFileSync(path.join(OUT, 'guest-posts.json'), JSON.stringify({ updated, guestPosts }));
const count = (t) => directories.filter((d) => d.types.includes(t)).length;
console.log(`directories: ${directories.length} (SaaS ${count('SaaS Directory')}, AI ${count('AI Directory')}); guest posts: ${guestPosts.length}; updated ${updated}`);
