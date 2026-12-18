import React from 'react';

export interface FaqItem { q: string; a: string }

/** Questions as <details>, plus FAQPage structured data. */
export default function Faq({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
  return (
    <div className="divide-y divide-gray-200 rounded-xl border border-gray-200">
      {items.map((i) => (
        <details key={i.q} className="group px-5 py-4">
          <summary className="cursor-pointer list-none font-semibold marker:hidden">
            <span className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>
            {i.q}
          </summary>
          <div className="mt-3 leading-7 text-gray-700">{i.a}</div>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
