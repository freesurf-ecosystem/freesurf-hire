import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PRODUCTS } from '../../config/products';
import Footer from '../Layout/Footer';

// The free.surf/directories section: its own header (Products and Directories
// dropdowns, like the other sections), the main FreeSurf
// footer. Data lives in web/content/directories/ (scripts/content/sync-directories.mjs).

export const CONTRIBUTE_URL = 'https://github.com/planting-moon/awesome-backlink-lists';

/** "Last updated" line shown under each list's heading. */
export function Updated({ date }: { date: string }) {
  return <p className="mt-2 text-sm text-gray-500">Last updated {date}</p>;
}

export const DIRECTORY_LISTS = [
  { href: '/directories/saas', label: 'SaaS directories', blurb: 'Sites that list software products' },
  { href: '/directories/ai', label: 'AI directories', blurb: 'Where people look for AI tools' },
  { href: '/directories/guest-posts', label: 'Guest post sites', blurb: 'Blogs that accept guest posts' },
];

type MenuItem = { href: string; title: string; blurb: string };

/** A nav item with a chevron that opens a panel of links (Products, Directories). */
function NavDropdown({ label, items, current }: { label: string; items: MenuItem[]; current: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="inline-flex items-center gap-1 text-[15px] font-medium text-gray-600 hover:text-gray-900"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="z-50 mt-2 grid gap-0.5 rounded-xl border border-gray-200 bg-white p-2 shadow-xl md:absolute md:right-0 md:w-72">
          {items.map((i) => (
            <a
              key={i.href}
              href={i.href}
              aria-current={i.href === current ? 'page' : undefined}
              className={`block rounded-lg px-3 py-2 hover:bg-gray-100 ${i.href === current ? 'bg-gray-100' : ''}`}
            >
              <span className="block text-sm font-semibold text-gray-900">{i.title}</span>
              <span className="block text-xs text-gray-500">{i.blurb}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

interface Props {
  title: string;
  description: string;
  path: string;
  children: React.ReactNode;
  jsonLd?: object;
}

export default function DirectoriesLayout({ title, description, path, children, jsonLd }: Props) {
  const url = `https://free.surf${path}`;
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" key="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      </Head>
      <div className="min-h-screen bg-white text-gray-900">
        <header className="border-b border-gray-200">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
            <a href="/directories" className="flex items-center gap-2 text-lg font-bold">
              <img src="/logo-black.svg" alt="" className="h-7 w-7 object-contain" />
              FreeSurf Directories
            </a>
            <button
              type="button"
              className="p-2 text-gray-700 md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <nav className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col gap-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8`}>
              <NavDropdown
                label="Products"
                current={path}
                items={PRODUCTS.map((p) => ({ href: p.href, title: p.name, blurb: p.blurb }))}
              />
              <NavDropdown
                label="Directories"
                current={path}
                items={[
                  { href: '/directories', title: 'All lists', blurb: 'Every free list in one place' },
                  ...DIRECTORY_LISTS.map((l) => ({ href: l.href, title: l.label, blurb: l.blurb })),
                ]}
              />
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">{children}</main>
        <Footer />
      </div>
    </>
  );
}
