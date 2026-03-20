import React from 'react';
import { ChevronDown } from 'lucide-react';
import { siteData } from '../config/siteData';

export function FAQ() {
  const { faqSection } = siteData;

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-serif text-center mb-16">{faqSection.titlePrefix} <span className="italic">{faqSection.titleItalic}</span></h2>
        
        <div className="space-y-4">
          {faqSection.faqs.map((faq, i) => (
            <details key={i} className="group border-b border-brand-dark/10 pb-4">
              <summary className="flex justify-between items-center font-serif text-lg cursor-pointer list-none py-4 focus:outline-none focus:ring-2 focus:ring-brand-dark/20 rounded px-2 -mx-2">
                <span>{faq.q}</span>
                <span className="transition group-open:rotate-180 flex-shrink-0 ml-4">
                  <ChevronDown className="w-5 h-5 text-brand-dark/40" />
                </span>
              </summary>
              <p className="text-brand-dark/60 font-sans text-sm pb-4 leading-relaxed pr-8 px-2">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
