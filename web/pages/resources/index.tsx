import React from 'react';
import Head from 'next/head';
import Header from '../../src/components/Layout/Header';
import ResourcesPage from '../../src/components/resources/components/ResourcesPage';

export default function Resources() {
  const pageUrl = 'https://free.surf/resources';

  return (
    <>
      <Head>
        <title>Resources - FreeSurf</title>
        <meta name="description" content="Free guides for homeowners and contractors on hiring, pricing jobs, and getting work done, from FreeSurf, the open-source contractor network." />
    {/* Thin for now: kept out of Google until it has real content (2026-12-13).
        Remove this tag and add the page back to public/sitemap.xml together. */}
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" key="canonical" href={pageUrl} />
    <meta property="og:title" content="Resources - FreeSurf" />
        <meta property="og:description" content="Free guides for homeowners and contractors on hiring, pricing jobs, and getting work done, from FreeSurf, the open-source contractor network." />
        <meta property="og:url" content={pageUrl} />
      </Head>
      <Header currentView="browse" />
      <ResourcesPage />
    </>
  );
}
