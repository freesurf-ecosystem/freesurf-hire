import React from 'react';
import Head from 'next/head';
import { BarChart3, Calendar, ChevronsRight, Github, Star, Users } from 'lucide-react';
import PostHeader from './PostHeader';
import PostFooter from './PostFooter';
import { POST_LANGS, POST_TEXT, PostLang, postLang } from './i18n';

// FreeSurf Post's landing page, in each language: free.surf/post (English) and
// free.surf/<lang>/post (see POST_LANGS). Moved here from freesurf-post (dashboard/landing/index.html)
// so the Post repo is only the app and its API. The app is at post.free.surf.
// Text lives in ./i18n.ts.

const SITE = 'https://free.surf';
const APP_SIGN_IN = 'https://post.free.surf/#auth';
const PLAY = 'https://play.google.com/store/apps/details?id=tools.freesurf.post';
const GITHUB = 'https://github.com/freesurf-ecosystem/freesurf-post';

const PLATFORMS = ['Bluesky', 'X', 'LinkedIn', 'Facebook', 'Instagram', 'Threads', 'TikTok', 'YouTube', 'Pinterest'];

const FEATURE_META = [
  { icon: ChevronsRight },
  { icon: Calendar },
  { icon: Users },
  { icon: BarChart3 },
  { icon: Github, href: GITHUB },
  { icon: Star, id: 'pricing' },
];


export default function PostLanding({ lang }: { lang: PostLang }) {
  const t = POST_TEXT[lang].landing;
  const info = postLang(lang);
  const url = `${SITE}${info.path}`;
  const features = t.features.map((f, i) => ({ ...f, ...FEATURE_META[i] }));
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FreeSurf Post',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android',
    url,
    inLanguage: info.hreflang,
    description: t.description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'FreeSurf', url: `${SITE}/` },
  };
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <link rel="canonical" key="canonical" href={url} />
        {POST_LANGS.map((l) => (
          <link key={`alt-${l.code}`} rel="alternate" hrefLang={l.hreflang} href={`${SITE}${l.path}`} />
        ))}
        <link key="alt-default" rel="alternate" hrefLang="x-default" href={`${SITE}/post`} />
        <meta property="og:locale" content={info.ogLocale} />
        <link rel="icon" type="image/svg+xml" href="/brand/post.svg" key="icon-svg" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FreeSurf" />
        <meta property="og:title" content={t.ogTitle} />
        <meta property="og:description" content={t.ogDescription} />
        <meta property="og:url" content={url} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </Head>
      <div className="fs-post" lang={info.hreflang} dir={info.dir}>
        <PostHeader signInHref={APP_SIGN_IN} lang={lang} />
        <main className="px-4 pb-16 sm:px-6">
          <section className="py-12 lg:py-16">
            <div className="fs-card mx-auto max-w-[620px] rounded-[28px] px-6 py-12 text-center sm:px-10">
              <img src="/brand/post.svg" alt="" className="mx-auto mb-5 h-16 w-16" />
              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
                <span className="font-semibold">FreeSurf Post</span>
                <br />
                <span>{t.headline}</span>
              </h1>
              <p className="mt-5 text-[19px] fs-secondary">{t.tagline}</p>
              <p className="mt-1 text-[15px] fs-muted">{t.powered[0]}</p>
              <p className="text-[15px] fs-muted">{t.powered[1]}</p>
              <p className="text-[15px] fs-muted">{t.powered[2]}</p>
              <div className="mt-6">
                <a href={APP_SIGN_IN} className="fs-btn-primary inline-block rounded-[14px] px-6 py-3.5 text-base font-semibold">
                  {t.cta}
                </a>
                {t.appNote && <p className="mt-2 text-[13px] fs-muted">{t.appNote}</p>}
              </div>
              <div className="mt-6">
                <a
                  href={PLAY}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.playAria}
                  className="inline-flex items-center gap-2.5 rounded-[12px] bg-black px-4 py-2 text-left text-white"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
                  </svg>
                  <span className="leading-tight">
                    <span className="block text-[10px] uppercase tracking-wide opacity-80">{t.playTop}</span>
                    <span className="block text-base font-semibold">Google Play</span>
                  </span>
                </a>
              </div>
              <div className="mt-8">
                <span className="text-xs font-semibold uppercase tracking-wider fs-muted">{t.worksWith}</span>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {PLATFORMS.map((p) => (
                    <span key={p} className="rounded-full border border-[rgba(29,27,24,0.12)] bg-white px-3 py-1 text-sm fs-secondary">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="features" className="scroll-mt-4">
            <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div key={f.title} id={f.id} className="fs-card scroll-mt-4 rounded-[20px] p-6">
                  <f.icon className="h-10 w-10 fs-text" strokeWidth={2} aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 fs-secondary">
                    {f.body}{' '}
                    {'link' in f && f.link && (
                      <a href={f.href} target="_blank" rel="noopener noreferrer" className="font-medium fs-text underline underline-offset-2">
                        {f.link}
                      </a>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {t.alternatives && (
            <section id="alternatives" className="scroll-mt-4 pt-4">
              <div className="fs-card mx-auto max-w-5xl rounded-[20px] p-6 sm:p-8">
                <h2 className="text-2xl font-bold fs-text">{t.alternatives.heading}</h2>
                {t.alternatives.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-[15px] leading-7 fs-secondary">{p}</p>
                ))}
                <p className="mt-4 text-[15px] leading-7 fs-secondary">
                  {t.alternatives.linksLabel}{' '}
                  {['Buffer', 'Hootsuite', 'Later'].map((name, i) => (
                    <React.Fragment key={name}>
                      {i > 0 && ', '}
                      <a href={`/post/comparisons/free-${name.toLowerCase()}-alternative`} className="font-medium fs-text underline underline-offset-2">
                        {name}
                      </a>
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </section>
          )}
        </main>
        <PostFooter lang={lang} />
      </div>
      {/* The free.surf/post look: Inter, warm near-black palette, 22px grid with a
          white cloud layer behind the content. */}
      <style jsx global>{`
        .fs-post {
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          background: #fff;
          color: #1d1b18;
          -webkit-font-smoothing: antialiased;
        }
        .fs-post, .fs-post * { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        .fs-post::before {
          content: '';
          position: fixed;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          background-image: linear-gradient(rgba(0, 0, 0, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.07) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .fs-post::after {
          content: '';
          position: fixed;
          inset: -10%;
          z-index: -1;
          pointer-events: none;
          background-image: radial-gradient(ellipse 360px 250px at 15% 10%, #fff 45%, transparent 100%),
            radial-gradient(ellipse 380px 260px at 55% 6%, #fff 45%, transparent 100%),
            radial-gradient(ellipse 340px 240px at 88% 14%, #fff 45%, transparent 100%),
            radial-gradient(ellipse 380px 260px at 30% 40%, #fff 45%, transparent 100%),
            radial-gradient(ellipse 360px 250px at 75% 45%, #fff 45%, transparent 100%),
            radial-gradient(ellipse 350px 240px at 12% 75%, #fff 45%, transparent 100%),
            radial-gradient(ellipse 380px 260px at 55% 80%, #fff 45%, transparent 100%),
            radial-gradient(ellipse 340px 240px at 92% 78%, #fff 45%, transparent 100%);
        }
        .fs-post .fs-card { background: #fff; border: 1px solid rgba(29, 27, 24, 0.09); }
        .fs-post h1 { letter-spacing: -0.02em; }
        .fs-post:lang(ja) h1, .fs-post:lang(ko) h1 { word-break: keep-all; overflow-wrap: anywhere; }
        .fs-post h1, .fs-post h3, .fs-post .fs-text { color: #1d1b18; }
        .fs-post .fs-secondary { color: #5f5647; }
        .fs-post .fs-muted { color: #8a8178; }
        .fs-post .fs-btn-primary { background: #1d1b18; color: #fff; }
        .fs-post .fs-btn-primary:hover { background: #000; }
      `}</style>
    </>
  );
}
