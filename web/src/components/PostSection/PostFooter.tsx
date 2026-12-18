import React from 'react';

// The free.surf/post section's own footer: a copy of the Post footer
// (freesurf-post dashboard/landing/index.html and js/components/freesurf-post-footer.js).
// Keep the three in step until there's one site-wide footer that adapts per app.

const COLUMNS = [
  {
    heading: 'Resources',
    links: [
      { label: 'Comparisons and guides', href: '/post/resources' },
      { label: 'LLMs.txt', href: '/post/llms.txt' },
    ],
  },
  { heading: 'Newsletter', links: [{ label: 'Feedfree Digest', href: 'https://feedfree.tech', external: true }] },
  {
    heading: 'FreeSurf tools',
    links: [
      { label: 'Hiring Network', href: '/' },
      { label: 'Invoices', href: '/invoices' },
      { label: 'Link-in-bio', href: '/links' },
      { label: 'Meeting Transcriber', href: '/transcriber' },
      { label: 'Natural Voice Reader', href: '/reader' },
      { label: 'Directories', href: '/directories' },
    ],
  },
  {
    heading: 'Platform',
    links: [
      { label: 'Home', href: '/post' },
      { label: 'GitHub', href: 'https://github.com/freesurf-ecosystem/freesurf-post' },
      { label: 'API reference', href: '/post/llms.txt' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Support', href: '/support' },
    ],
  },
] as { heading: string; links: { label: string; href: string; external?: boolean }[] }[];

export default function PostFooter() {
  return (
    <footer className="mt-12 border-t border-[rgba(29,27,24,0.09)] bg-white px-6 pb-6 pt-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-10 lg:flex-row">
        <div className="lg:max-w-[380px]">
          <a href="/post" className="inline-flex items-center gap-2 text-lg font-bold text-[#1d1b18]">
            <img src="/brand/post.svg" alt="" className="h-7 w-7" />
            FreeSurf Post
          </a>
          <p className="mt-2 text-[13px] leading-6 text-gray-500">
            FreeSurf Post is a free social media scheduler. FreeSurf is an ecosystem of tools supporting a free,
            open-source contractor network connecting clients and contractors directly. No middleman fees, no
            subscriptions necessary.
          </p>
        </div>
        <div className="flex flex-wrap gap-10">
          {COLUMNS.map((c) => (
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
      <div className="mx-auto mt-7 max-w-[1200px] border-t border-gray-200 pt-4 text-xs text-gray-500">
        &copy; {new Date().getFullYear()} FreeSurf Post. Built for independent workers.
      </div>
    </footer>
  );
}
