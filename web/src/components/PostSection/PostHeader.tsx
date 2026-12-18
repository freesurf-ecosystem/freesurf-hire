import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

// The free.surf/post section's own header: a copy of the header on the Post
// landing page (freesurf-post dashboard/landing/index.html). Each app section
// keeps its own header and footer, so changes here don't touch the other apps.
// "Sign in / Sign up" goes to the free.surf/post landing page (not the app) to keep
// visitors on the main domain until they're ready to sign up there.

const PRODUCTS = [
  { name: 'Hiring Network', href: '/', blurb: 'Find contractors and freelancers, commission-free' },
  { name: 'Post', href: '/post', blurb: 'Schedule posts to every social network' },
  { name: 'Invoices', href: '/invoices', blurb: 'Create and send invoices' },
  { name: 'Link-in-bio', href: '/links', blurb: 'One page for all your links' },
  { name: 'Transcriber', href: '/transcriber', blurb: 'Turn audio into text' },
  { name: 'Reader', href: '/reader', blurb: 'Listen to any text read aloud' },
];

const LINKS = [
  { label: 'Features', href: '/post#features' },
  { label: 'Pricing', href: '/post#pricing' },
  { label: 'Resources', href: '/post/resources' },
];

/** signInHref: the landing page passes the app's sign-in; other Post pages keep visitors on /post. */
export default function PostHeader({ signInHref = '/post' }: { signInHref?: string }) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setProductsOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  const link = 'text-[15px] font-medium text-[#5f5647] hover:text-[#1d1b18]';
  const cta = 'rounded-[12px] bg-[#1d1b18] px-4 py-2 text-sm font-semibold text-white hover:bg-black';

  return (
    <header>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-4 py-5 sm:px-6 sm:pl-8">
        <a href="/post" className="flex items-center gap-2 text-lg font-bold text-[#1d1b18]" aria-label="FreeSurf Post">
          <img src="/brand/post.svg" alt="" className="h-7 w-7" />
          FreeSurf Post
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
          <div ref={ref} className="relative">
            <button
              type="button"
              className={`${link} inline-flex items-center gap-1`}
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen((v) => !v)}
            >
              Products
              <ChevronDown className={`h-4 w-4 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </button>
            {productsOpen && (
              <div className="z-50 mt-2 grid gap-0.5 rounded-xl border border-gray-200 bg-white p-2 shadow-xl md:absolute md:left-1/2 md:w-72 md:-translate-x-1/2">
                {PRODUCTS.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    aria-current={p.href === '/post' ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-2 hover:bg-gray-100 ${p.href === '/post' ? 'bg-gray-100' : ''}`}
                  >
                    <span className="block text-sm font-semibold text-gray-900">{p.name}</span>
                    <span className="block text-xs text-gray-500">{p.blurb}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={link}>{l.label}</a>
          ))}
          <a href={signInHref} className={`${cta} text-center`}>Sign in / Sign up</a>
        </nav>
      </div>
    </header>
  );
}
