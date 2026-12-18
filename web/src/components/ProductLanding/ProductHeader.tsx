import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

// Header for the app landing pages (Transcriber, Reader, Calories). Same shape
// as free.surf/post: product name on the left, then Products ▾, page anchors
// and the app button. No contractor login here.

const PRODUCTS = [
  { name: 'Hiring Network', href: '/', blurb: 'Find contractors and freelancers, commission-free' },
  { name: 'Post', href: '/post', blurb: 'Schedule posts to every social network' },
  { name: 'Invoices', href: '/invoices', blurb: 'Create and send invoices' },
  { name: 'Link-in-bio', href: '/links', blurb: 'One page for all your links' },
  { name: 'Transcriber', href: '/transcriber', blurb: 'Turn audio into text' },
  { name: 'Reader', href: '/reader', blurb: 'Listen to any text read aloud' },
];

interface ProductHeaderProps {
  /** e.g. "FreeSurf Transcriber" */
  brand: string;
  path: string;
  logo?: string;
  cta?: { label: string; href: string };
  /** Links after Products ▾. Defaults to the landing-page anchors. */
  links?: { label: string; href: string }[];
}

const DEFAULT_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'FAQ', href: '#faq' },
];

export default function ProductHeader({ brand, path, logo, cta, links = DEFAULT_LINKS }: ProductHeaderProps) {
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

  return (
    <header>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-4 py-5 sm:px-6 sm:pl-8 md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href={path} className="flex items-center gap-2 text-lg font-bold text-gray-900">
          <img src={logo || '/logo-black.svg'} alt="" className="h-7 w-7 object-contain" />
          {brand}
        </a>

        <button
          type="button"
          className="md:hidden p-2 text-gray-700"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <nav
          className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col gap-4 md:col-start-2 md:flex md:w-auto md:flex-row md:items-center md:justify-self-center md:gap-[34px]`}
        >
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
                    aria-current={p.href === path ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-2 hover:bg-gray-100 ${p.href === path ? 'bg-gray-100' : ''}`}
                  >
                    <span className="block text-sm font-semibold text-gray-900">{p.name}</span>
                    <span className="block text-xs text-gray-500">{p.blurb}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          {links.map((l) => (
            <a key={l.href} href={l.href} className={link}>{l.label}</a>
          ))}
          {cta && (
            <a href={cta.href} className="fs-btn-primary rounded-[14px] px-4 py-2 text-sm font-semibold md:hidden">
              {cta.label}
            </a>
          )}
        </nav>
        {cta && (
          <a
            href={cta.href}
            className="fs-btn-primary hidden justify-self-end rounded-[14px] px-4 py-2 text-sm font-semibold md:inline-block"
          >
            {cta.label}
          </a>
        )}
      </div>
    </header>
  );
}
