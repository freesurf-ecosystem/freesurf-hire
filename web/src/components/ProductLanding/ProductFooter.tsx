import React from 'react';

// Footer for the app landing pages, in the same layout as the Post app's footer
// (freesurf-post dashboard/js/components/freesurf-post-footer.js). Each app gets
// its own name and tagline, and the tools list leaves out the current app.

const TOOLS = [
  { name: 'Hiring Network', href: '/' },
  { name: 'Post', href: '/post' },
  { name: 'Invoices', href: '/invoices' },
  { name: 'Link-in-bio', href: '/links' },
  { name: 'Meeting Transcriber', href: '/transcriber' },
  { name: 'Natural Voice Reader', href: '/reader' },
];

interface ProductFooterProps {
  brand: string;
  path: string;
  logo?: string;
  tagline: string;
  /** Extra columns shown before Newsletter, e.g. Post's Resources. */
  columns?: { heading: string; links: { label: string; href: string }[] }[];
}

export default function ProductFooter({ brand, path, logo, tagline, columns = [] }: ProductFooterProps) {
  const heading = 'mb-1 text-xs font-bold uppercase tracking-wider text-gray-500';
  const link = 'text-sm text-gray-600 hover:text-black';
  return (
    <footer className="mt-12 border-t border-[rgba(29,27,24,0.09)] bg-white px-6 pb-6 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 sm:flex-row sm:flex-wrap">
        <div className="max-w-sm">
          <a href={path} className="inline-flex items-center gap-2 text-lg font-bold text-gray-900">
            <img src={logo || '/logo-black.svg'} alt="" className="h-7 w-7 object-contain" />
            {brand}
          </a>
          <p className="mt-2 text-sm leading-6 text-gray-500">{tagline}</p>
        </div>
        <div className="flex flex-wrap gap-10">
          {columns.map((c) => (
            <div key={c.heading} className="flex flex-col gap-2">
              <span className={heading}>{c.heading}</span>
              {c.links.map((l) => (
                <a key={l.href} className={link} href={l.href}>{l.label}</a>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <span className={heading}>Newsletter</span>
            <a className={link} href="https://feedfree.tech" target="_blank" rel="noopener noreferrer">Feedfree Digest</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className={heading}>FreeSurf tools</span>
            {TOOLS.filter((t) => t.href !== path).map((t) => (
              <a key={t.href} className={link} href={t.href}>{t.name}</a>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className={heading}>Legal</span>
            <a className={link} href="/privacy">Privacy</a>
            <a className={link} href="/terms">Terms</a>
            <a className={link} href="/support">Support</a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-7 max-w-6xl border-t border-gray-200 pt-4 text-xs text-gray-500">
        &copy; {new Date().getFullYear()} {brand}. Part of FreeSurf, free tools for independent workers.
      </div>
    </footer>
  );
}
