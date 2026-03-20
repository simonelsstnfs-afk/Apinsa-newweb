import React from 'react';
import { siteData } from '../config/siteData';

export function Mission() {
  const { mission } = siteData;

  return (
    <section className="bg-brand-dark text-white py-24 relative">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8 text-balance">
          {mission.titlePrefix} <span className="italic">{mission.titleItalic}</span>
        </h2>
        <p className="text-white/60 font-sans max-w-2xl mx-auto text-sm md:text-base">
          {mission.description}
        </p>
      </div>

      {mission.images[0] && (
        <div className="hidden lg:block absolute top-10 left-[15%] w-48 h-64 rounded-xl overflow-hidden opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-300 motion-reduce:transition-none">
          <img src={mission.images[0]} alt="Técnico trabajando" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
        </div>
      )}
      {mission.images[1] && (
        <div className="hidden lg:block absolute bottom-10 right-[15%] w-56 h-48 rounded-xl overflow-hidden opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-300 motion-reduce:transition-none">
          <img src={mission.images[1]} alt="Casa limpia" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
        </div>
      )}
    </section>
  );
}
