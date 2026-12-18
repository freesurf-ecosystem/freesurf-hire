import React from 'react';
import Head from 'next/head';
import Footer from '../Layout/Footer';

// The free.surf/directories section: its own light header, the main FreeSurf
// footer. Data lives in web/content/directories/ (scripts/content/sync-directories.mjs).

export const DIRECTORY_LISTS = [
  { href: '/directories/saas', label: 'SaaS directories' },
  { href: '/directories/ai', label: 'AI directories' },
  { href: '/directories/guest-posts', label: 'Guest post sites' },
];

interface Props {
  title: string;
  description: string;
  path: string;
  children: React.ReactNode;
  jsonLd?: object;
}

export default function DirectoriesLayout({ title, description, path, children, jsonLd }: Props) {
  const url = `https://free.surf${path}`;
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
            <nav className="flex flex-wrap items-center gap-5 text-[15px] font-medium text-gray-600">
              {DIRECTORY_LISTS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={l.href === path ? 'page' : undefined}
                  className={l.href === path ? 'text-gray-900 underline underline-offset-4' : 'hover:text-gray-900'}
                >
                  {l.label}
                </a>
              ))}
              <a href="/" className="hover:text-gray-900">Hiring Network</a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">{children}</main>
        <Footer />
      </div>
    </>
  );
}
