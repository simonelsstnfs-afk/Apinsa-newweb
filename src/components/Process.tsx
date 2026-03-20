import React from 'react';
import { siteData } from '../config/siteData';

export function Process() {
  const { processSection } = siteData;

  return (
    <section id="metodo" className="py-24 bg-brand-sand">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">{processSection.titlePrefix} <span className="italic">{processSection.titleItalic}</span></h2>
          <p className="text-brand-text/60 font-sans text-sm max-w-2xl">
            {processSection.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {processSection.steps.map((step, index) => (
            <div key={index} className="bg-white border border-brand-dark/5 p-10 flex flex-col h-full hover:shadow-lg transition-shadow">
              <span className="font-serif text-5xl text-brand-accent/30 mb-auto pb-12 block">{step.number}</span>
              <div>
                <h3 className="font-serif text-xl mb-3 text-brand-dark">{step.title}</h3>
                <p className="text-brand-text/60 text-sm font-sans leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
