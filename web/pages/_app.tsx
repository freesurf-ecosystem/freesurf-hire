import type { AppProps } from 'next/app';
import Head from 'next/head';
import '../src/index.css';
// Global CSS for the MapLibre map used by the contractor service-area picker.
// Pages Router only allows global stylesheets in _app, so it lives here rather
// than in the component that uses it.
import 'maplibre-gl/dist/maplibre-gl.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        {/* Favicon - black logo mark in browser tabs */}
        {/* PNG sizes are multiples of 48 for Google results; ICO for old fallbacks. */}
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

        {/* Open Graph / Social Media */}
        <meta property="og:site_name" content="FreeSurf" />
        <meta property="og:image" content="https://free.surf/og-image.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="FreeSurf — Open-source contractor network" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://free.surf/og-image.png" />
        
        {/* Critical resource hints for performance */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        
        {/* Preload critical hero image for LCP optimization */}
        <link 
          rel="preload" 
          as="image" 
          href="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600" 
          fetchPriority="high"
        />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//images.pexels.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="//fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Reduce render-blocking resources */}
        <meta name="color-scheme" content="light dark" />
        
        {/* Additional performance hints */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </Head>

      <Component {...pageProps} />
    </>
  );
}