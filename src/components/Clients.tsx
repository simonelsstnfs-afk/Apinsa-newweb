import React from 'react';
import { siteData } from '../config/siteData';

export function Clients() {
  const { clientsSection } = siteData;

  return (
    <section className="py-20 bg-brand-light border-y border-brand-dark/5">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm font-sans text-brand-dark/50 uppercase tracking-widest mb-10">
          {clientsSection.subtitle}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
          {clientsSection.clients.map((client, index) => (
            <div key={index} className={`font-serif text-xl font-bold ${client.italic ? 'italic' : ''}`}>
              {client.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
