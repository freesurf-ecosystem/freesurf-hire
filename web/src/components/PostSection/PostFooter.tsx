import React from 'react';
import { POST_LANGS, POST_TEXT, PostLang, postHome } from './i18n';

type Column = { heading: string; links: { label: string; href: string; external?: boolean }[] };

// Every comparison article, linked from each Post page so search engines find them.
const COMPARISONS = [
  { name: 'Buffer', href: '/post/comparisons/free-buffer-alternative' },
  { name: 'Hootsuite', href: '/post/comparisons/free-hootsuite-alternative' },
  { name: 'Later', href: '/post/comparisons/free-later-alternative' },
  { name: 'Upwork', href: '/comparisons/free-upwork-alternative' },
];

function columns(lang: PostLang): Column[] {
  const t = POST_TEXT[lang].footer;
  const tools = ['/', '/invoices', '/links', '/transcriber', '/reader', '/directories'];
  return [
    {
      heading: t.resources,
      links: [
        { label: t.comparisons, href: '/post/resources' },
        { label: 'LLMs.txt', href: '/post/llms.txt' },
      ],
    },
    {
      heading: t.compare,
      links: COMPARISONS.map((c) => ({ label: lang === 'en' ? `${c.name} alternative` : `${c.name} vs FreeSurf`, href: c.href })),
    },
    { heading: t.newsletter, links: [{ label: 'Feedfree Digest', href: 'https://feedfree.tech', external: true }] },
    { heading: t.tools, links: tools.map((href, i) => ({ label: t.toolNames[i], href })) },
    {
      heading: t.platform,
      links: [
        { label: t.home, href: postHome(lang) },
        { label: 'GitHub', href: 'https://github.com/freesurf-ecosystem/freesurf-post' },
        { label: t.api, href: '/post/llms.txt' },
      ],
    },
    {
      heading: t.legal,
      links: [
        { label: t.privacy, href: '/privacy' },
        { label: t.terms, href: '/terms' },
        { label: t.support, href: '/support' },
      ],
    },
  ];
}

// The free.surf/post section's own footer: a copy of the Post footer
// (freesurf-post dashboard/landing/index.html and js/components/freesurf-post-footer.js).
// Keep the three in step until there's one site-wide footer that adapts per app.


export default function PostFooter({ lang = 'en' }: { lang?: PostLang }) {
  const t = POST_TEXT[lang].footer;
  return (
    <footer className="mt-12 border-t border-[rgba(29,27,24,0.09)] bg-white px-6 pb-6 pt-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-10 lg:flex-row">
        <div className="lg:max-w-[290px]">
          <a href={postHome(lang)} className="inline-flex items-center gap-2 text-lg font-bold text-[#1d1b18]">
            <img src="/brand/post.svg" alt="" className="h-7 w-7" />
            FreeSurf Post
          </a>
          <p className="mt-2 text-[13px] leading-6 text-gray-500">{t.blurb}</p>
        </div>
        <div className="flex flex-wrap gap-x-10 gap-y-10 lg:gap-x-7">
          {columns(lang).map((c) => (
            <div key={c.heading} className="flex flex-col gap-2">
              <span className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-500">{c.heading}</span>
              {c.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm text-gray-600 hover:text-black"
                  {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-7 flex max-w-[1200px] flex-wrap justify-between gap-3 border-t border-gray-200 pt-4 text-xs text-gray-500">
        <span>&copy; {new Date().getFullYear()} FreeSurf Post. {t.builtFor}</span>
        <nav aria-label={t.language} className="flex flex-wrap gap-x-3 gap-y-1">
          {POST_LANGS.map((l) => (
            <a
              key={l.code}
              href={l.path}
              hrefLang={l.hreflang}
              lang={l.hreflang}
              dir={l.dir}
              aria-current={l.code === lang ? 'true' : undefined}
              className={l.code === lang ? 'font-semibold text-gray-800' : 'hover:text-black'}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-6 flex max-w-[1200px] flex-wrap items-center justify-center gap-6">
        <a
          href="https://productwatch.io/products/freesurf-post?utm_source=badge"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Featured on Product Watch"
        >
          <img
            src="https://productwatch.io/backend/api/v1/badge/featured?productId=0164ea6c-758a-4daa-9f43-98493b7e7d59&darkMode=false"
            alt="FreeSurf Post - Featured on Product Watch"
            style={{ width: 250, maxWidth: '100%', height: 'auto' }}
            loading="lazy"
          />
        </a>
        <a
          href="https://peerpush.com/p/freesurf-post"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="FreeSurf Post on PeerPush"
        >
          <img
            src="https://peerpush.com/p/freesurf-post/badge.png"
            alt="FreeSurf Post on PeerPush"
            width={230}
            height={65}
            style={{ width: 230, maxWidth: '100%', height: 'auto' }}
            loading="lazy"
          />
        </a>
        <a
          href="https://launch-list.org/product/freesurf-post"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Live on Launch List"
        >
          <img
            src="https://launch-list.org/badges/svg/launch_list_badge_live.svg"
            alt="Launch List Badge"
            style={{ height: 50, maxWidth: '100%', width: 'auto' }}
            loading="lazy"
          />
        </a>
        <a
          href="https://neeed.directory/products/freesurf-post?utm_source=freesurf-post"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Featured on neeed.directory"
        >
          <img
            src="https://neeed.directory/badges/neeed-badge-light.svg"
            alt="Featured on neeed.directory"
            width={139}
            height={20}
            style={{ width: 139, maxWidth: '100%', height: 'auto' }}
            loading="lazy"
          />
        </a>
      </div>
    </footer>
  );
}
