import React from 'react';
import { siteData } from '../config/siteData';

export function Hero() {
  const { hero } = siteData;

  return (
    <section className="relative min-h-[85vh] bg-white text-brand-text flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={hero.backgroundImage} 
          alt="Entorno profesional Apinsa" 
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-6 text-balance text-brand-dark">
            {hero.titlePrefix} <span className="italic text-brand-accent">{hero.titleItalic}</span>
          </h1>
          <p className="text-lg text-brand-text/70 mb-10 max-w-lg font-sans font-light leading-relaxed">
            {hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-accent text-white px-8 py-4 rounded-full font-medium hover:bg-brand-accent/90 shadow-md hover:shadow-lg transition-all flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 min-h-[44px]">
              {hero.primaryCTA}
            </button>
            <button className="border border-brand-dark/20 text-brand-dark px-8 py-4 rounded-full font-medium hover:bg-brand-dark/5 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-dark focus:ring-offset-2 min-h-[44px]">
              {hero.secondaryCTA}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
