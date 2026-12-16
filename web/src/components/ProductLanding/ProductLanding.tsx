import React from 'react';
import Head from 'next/head';
import ProductHeader from './ProductHeader';
import ProductFooter from './ProductFooter';
import { SITE_URL } from '../../config/site';

export interface ProductAction {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ProductLandingProps {
  /** Path on free.surf, e.g. "/reader". */
  path: string;
  /** Product name as it appears in the tools list and structured data. */
  name: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  actions: ProductAction[];
  /** Shown under the buttons, e.g. "iPhone version coming soon". */
  availabilityNote?: string;
  steps: { title: string; body: string }[];
  features: { title: string; body: string }[];
  uses: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  /** schema.org applicationCategory, e.g. "BusinessApplication". */
  category: string;
  operatingSystems: string;
  /** Product logo under /public, e.g. "/brand/reader.png". */
  logo?: string;
  /** One line about the app for the footer. */
  footerTagline?: string;
  /** A working web version of the tool, shown right under the hero. */
  tool?: React.ReactNode;
  /** Longer explanatory sections, shown before the FAQs. */
  about?: { heading: string; paragraphs: string[] }[];
}

export default function ProductLanding(props: ProductLandingProps) {
  const pageUrl = `${SITE_URL}${props.path}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: props.name,
      url: pageUrl,
      description: props.description,
      applicationCategory: props.category,
      operatingSystem: props.operatingSystems,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'FreeSurf', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: props.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <Head>
        <title>{props.title}</title>
        <meta name="description" content={props.description} />
        <link rel="canonical" key="canonical" href={pageUrl} />
        <meta property="og:title" content={props.title} />
        <meta property="og:description" content={props.description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <div className="fs-product">
      <ProductHeader
        brand={props.eyebrow}
        path={props.path}
        logo={props.logo}
        cta={!props.tool && props.actions[0] ? { label: 'Get the app', href: props.actions[0].href } : undefined}
      />
      <main>
        {/* Hero card, in the style of free.surf/post. */}
        <section className="px-4 py-12 sm:px-6 lg:py-16">
          <div className="fs-card mx-auto max-w-3xl rounded-[28px] px-6 py-10 text-center sm:px-10 sm:py-12">
            <h1 className="text-4xl font-extrabold tracking-tight fs-text sm:text-5xl">{props.headline}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 fs-secondary">{props.intro}</p>
            {props.tool && <div id="try-it" className="mt-8 text-left">{props.tool}</div>}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {props.actions.map((action) => (
                <a
                  key={action.href}
                  href={action.href}
                  className={
                    action.primary || props.actions.length === 1
                      ? 'fs-btn-primary rounded-[14px] px-5 py-3 font-semibold'
                      : 'fs-btn-secondary rounded-[14px] px-5 py-3 font-semibold'
                  }
                >
                  {action.label}
                </a>
              ))}
            </div>
            {props.availabilityNote && <p className="mt-4 text-sm fs-muted">{props.availabilityNote}</p>}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900">How it works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {props.steps.map((step, index) => (
              <li key={step.title} className="fs-card rounded-[20px] p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full fs-step text-sm font-bold">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="features" className="scroll-mt-4">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-bold text-gray-900">Features</h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {props.features.map((feature) => (
                <div key={feature.title} className="fs-card rounded-[20px] p-5">
                  <dt className="font-semibold text-gray-900">{feature.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-gray-600">{feature.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900">What people use it for</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {props.uses.map((use) => (
              <div key={use.title} className="fs-card rounded-[20px] p-5">
                <h3 className="font-semibold text-gray-900">{use.title}</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">{use.body}</p>
              </div>
            ))}
          </div>
        </section>

        {props.about?.map((block) => (
          <section key={block.heading} className="mx-auto max-w-4xl px-4 pb-14 sm:px-6">
            <div className="fs-card rounded-[20px] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">{block.heading}</h2>
            {block.paragraphs.map((text, i) => (
              <p key={i} className="mt-4 leading-7 fs-secondary">{text}</p>
            ))}
            </div>
          </section>
        ))}

        <section id="faq" className="scroll-mt-4">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-bold text-gray-900">Frequently asked questions</h2>
            <dl className="mt-6 space-y-4">
              {props.faqs.map((faq) => (
                <div key={faq.question} className="fs-card rounded-[20px] p-5">
                  <dt className="font-semibold text-gray-900">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-6 text-gray-700">{faq.answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-gray-600">
              How your data is handled is set out in the{' '}
              <a href="/privacy" className="fs-text underline">
                Privacy Policy
              </a>
              . Questions? See{' '}
              <a href="/support" className="fs-text underline">
                Support
              </a>
              .
            </p>
          </div>
        </section>

      </main>
      <ProductFooter
        brand={props.eyebrow}
        path={props.path}
        logo={props.logo}
        tagline={props.footerTagline ?? `${props.eyebrow} is a free tool from FreeSurf. FreeSurf is an ecosystem of tools supporting a free, open-source contractor network connecting clients and contractors directly. No middleman fees, no subscriptions necessary.`}
      />
      </div>
      {/* free.surf/post look: Inter, warm near-black palette, 22px grid with a
          white cloud layer behind the content. Scoped to .fs-product. */}
      <style jsx global>{`
        .fs-product {
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          background: #fff;
          color: #1d1b18;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .fs-product::before {
          content: '';
          position: fixed;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          background-image: linear-gradient(rgba(0, 0, 0, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.07) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .fs-product::after {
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
        .fs-product .fs-card {
          background: #fff;
          border: 1px solid rgba(29, 27, 24, 0.09);
        }
        .fs-product .fs-text { color: #1d1b18; }
        .fs-product .fs-secondary { color: #5f5647; }
        .fs-product .fs-muted { color: #8a8178; }
        .fs-product .fs-step { background: rgba(29, 27, 24, 0.06); color: #1d1b18; }
        .fs-product .fs-btn-primary { background: #1d1b18; color: #fff; border: 1.5px solid #1d1b18; }
        .fs-product .fs-btn-primary:hover { background: #000; }
        .fs-product .fs-btn-secondary { background: #fff; color: #1d1b18; border: 1.5px solid rgba(29, 27, 24, 0.09); }
        .fs-product .fs-btn-secondary:hover { border-color: #1d1b18; }
        .fs-product, .fs-product * { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        .fs-product h1 { letter-spacing: -0.02em; }
        .fs-product h2, .fs-product h3, .fs-product dt { color: #1d1b18; }
        .fs-product .text-gray-600, .fs-product .text-gray-700 { color: #5f5647; }
        .fs-product .text-gray-500, .fs-product .text-gray-400 { color: #8a8178; }
        .fs-product .bg-blue-600 { background-color: #1d1b18; }
        .fs-product .hover\:bg-blue-700:hover { background-color: #000; }
        .fs-product .text-blue-600 { color: #1d1b18; }
        .fs-product .focus\:ring-blue-500:focus { --tw-ring-color: rgba(29, 27, 24, 0.25); }
        .fs-product .rounded-lg { border-radius: 14px; }
        .fs-product .rounded-2xl { border-radius: 20px; }
      `}</style>
    </>
  );
}
