import React from 'react';
import Head from 'next/head';
import { INVOICES_LANGS, INVOICES_TEXT, InvoicesLang } from './i18n';

// Translated landing pages for FreeSurf Invoices: free.surf/<lang>/invoices. Text in ./i18n.ts.
// Every button leads to the tool at /invoices, which another worker serves, so use plain links.

const SITE = 'https://free.surf';
const TOOL = '/invoices';
const PLAY = 'https://play.google.com/store/apps/details?id=tools.freesurf.invoices';
const APPLE = 'https://apps.apple.com/us/app/freesurf-invoice-maker/id6797242505';

function SampleInvoice({ lang }: { lang: InvoicesLang }) {
  const s = INVOICES_TEXT[lang].sample;
  const locale = INVOICES_LANGS.find((l) => l.code === lang)!.hreflang;
  const money = (n: number) => new Intl.NumberFormat(locale, { style: 'currency', currency: s.currency }).format(n);
  const subtotal = s.lines.reduce((sum, [, q, p]) => sum + q * p, 0);
  const tax = (subtotal * s.taxRate) / 100;
  return (
    <div className="rounded-2xl border border-[#d8cfc3] bg-white p-6 text-sm shadow-sm sm:p-8">
      <div className="flex items-baseline justify-between">
        <p className="text-2xl font-bold">Invoice</p>
        <p className="text-[#675f58]">INV-001</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        {[['From', s.business], ['To', s.client]].map(([label, name]) => (
          <div key={label}>
            <p className="text-xs text-[#675f58]">{label}</p>
            <p className="font-semibold">{name}</p>
          </div>
        ))}
      </div>
      <table className="mt-6 w-full">
        <thead>
          <tr className="border-b-2 border-[#d8cfc3] text-xs text-[#675f58]">
            <th className="pb-2 text-left font-medium">Description</th>
            <th className="pb-2 text-right font-medium">Qty</th>
            <th className="hidden pb-2 text-right font-medium sm:table-cell">Rate</th>
            <th className="pb-2 text-right font-medium">Total</th>
          </tr>
        </thead>
        <tbody>
          {s.lines.map(([name, quantity, price]) => (
            <tr key={name} className="border-b border-[#e8e0d6]">
              <td className="py-2.5 pr-2">{name}</td>
              <td className="py-2.5 text-right">{quantity}</td>
              <td className="hidden py-2.5 text-right sm:table-cell">{money(price)}</td>
              <td className="py-2.5 text-right">{money(quantity * price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="ml-auto mt-4 grid max-w-[260px] grid-cols-2 gap-y-1.5">
        <dt>Subtotal</dt>
        <dd className="text-right">{money(subtotal)}</dd>
        {tax > 0 && (
          <>
            <dt>Tax ({s.taxRate}%)</dt>
            <dd className="text-right">{money(tax)}</dd>
          </>
        )}
        <dt className="text-base font-bold">Total ({s.currency})</dt>
        <dd className="text-right text-base font-bold">{money(subtotal + tax)}</dd>
      </dl>
    </div>
  );
}

function StoreLink({ href, top, name }: { href: string; top: string; name: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#1f1a17] px-4 py-2 leading-tight hover:bg-white">
      <span className="block text-xs">{top}</span>
      <span className="block font-semibold">{name}</span>
    </a>
  );
}

export default function InvoicesLanding({ lang }: { lang: InvoicesLang }) {
  const t = INVOICES_TEXT[lang];
  const info = INVOICES_LANGS.find((l) => l.code === lang)!;
  const url = `${SITE}/${lang}/invoices`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FreeSurf Invoices',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    url,
    description: t.description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: 'FreeSurf', url: `${SITE}/` },
  };
  const button = 'inline-block rounded-xl bg-[#0d6b61] px-6 py-3.5 font-semibold text-white hover:bg-[#0a544c]';
  return (
    <>
      <Head>
        <title>{t.title}</title>
        <meta name="description" content={t.description} />
        <link rel="canonical" key="canonical" href={url} />
        <link key="alt-en" rel="alternate" hrefLang="en" href={`${SITE}${TOOL}`} />
        {INVOICES_LANGS.map((l) => (
          <link key={`alt-${l.code}`} rel="alternate" hrefLang={l.hreflang} href={`${SITE}/${l.code}/invoices`} />
        ))}
        <link key="alt-default" rel="alternate" hrefLang="x-default" href={`${SITE}${TOOL}`} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={info.ogLocale} />
        <meta property="og:title" content={t.title} />
        <meta property="og:description" content={t.description} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </Head>
      <div lang={info.hreflang} className="min-h-screen bg-[#f4f1ea] text-[#1f1a17]">
        <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
          <a href={`/${lang}/invoices`} className="font-bold">FreeSurf Invoices</a>
          <a href={TOOL} className="font-semibold text-[#0d6b61] hover:underline">{t.cta}</a>
        </header>

        <main className="mx-auto max-w-5xl px-5 pb-16">
          <section className="grid items-center gap-10 py-10 md:grid-cols-2 lg:py-16">
            <div>
              <h1 className="text-4xl font-bold leading-tight text-balance lg:text-5xl">{t.headline}</h1>
              <p className="mt-5 text-lg leading-relaxed">{t.tagline}</p>
              <a href={TOOL} className={`mt-7 ${button}`}>{t.cta}</a>
              <p className="mt-3 max-w-[46ch] text-sm text-[#675f58]">{t.appNote}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <StoreLink href={APPLE} top={t.appleTop} name="App Store" />
                <StoreLink href={PLAY} top={t.playTop} name="Google Play" />
              </div>
            </div>
            <SampleInvoice lang={lang} />
          </section>

          <section className="border-t border-[#d8cfc3] py-12">
            <h2 className="text-2xl font-bold text-balance">{t.featuresTitle}</h2>
            <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {t.features.map((f) => (
                <div key={f.title}>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#675f58]">{f.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-[#d8cfc3] py-12">
            <h2 className="text-2xl font-bold text-balance">{t.stepsTitle}</h2>
            <ol className="mt-7 grid gap-7 md:grid-cols-3 md:gap-10">
              {t.steps.map((step, i) => (
                <li key={step.title}>
                  <h3 className="font-semibold">{i + 1}. {step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#675f58]">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="border-t border-[#d8cfc3] py-12">
            <h2 className="text-2xl font-bold text-balance">{t.faqTitle}</h2>
            <div className="mt-7 max-w-[68ch] space-y-6">
              {t.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold">{f.q}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#675f58]">{f.a}</p>
                </div>
              ))}
            </div>
            <a href={TOOL} className={`mt-9 ${button}`}>{t.cta}</a>
          </section>
        </main>

        <footer className="border-t border-[#d8cfc3] text-sm">
          <div className="mx-auto max-w-5xl space-y-4 px-5 py-8">
            <p className="flex flex-wrap gap-x-5 gap-y-2">
              <span className="font-semibold">{t.footer.tools}:</span>
              <a href={`/${lang}/post`} className="hover:underline">{t.footer.post}</a>
              <a href="/links" className="hover:underline">{t.footer.links}</a>
            </p>
            <nav aria-label={t.footer.language} className="flex flex-wrap gap-x-5 gap-y-2">
              <a href={TOOL} hrefLang="en" lang="en" className="hover:underline">English</a>
              {INVOICES_LANGS.map((l) => (
                <a key={l.code} href={`/${l.code}/invoices`} hrefLang={l.hreflang} lang={l.hreflang}
                  aria-current={l.code === lang ? 'page' : undefined} className={l.code === lang ? 'font-semibold' : 'hover:underline'}>
                  {l.label}
                </a>
              ))}
            </nav>
            <p className="flex flex-wrap gap-x-5 gap-y-2 text-[#675f58]">
              <span>&copy; {new Date().getFullYear()} FreeSurf</span>
              <a href="/privacy" className="hover:underline">{t.footer.privacy}</a>
              <a href="/terms" className="hover:underline">{t.footer.terms}</a>
              <a href="/support" className="hover:underline">{t.footer.support}</a>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
