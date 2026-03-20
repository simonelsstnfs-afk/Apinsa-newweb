import React from 'react';
import { siteData } from '../config/siteData';

export function InstagramGallery() {
  const { socialProofSection } = siteData;
  const SocialIcon = socialProofSection.icon;

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-12">
        <SocialIcon className="w-8 h-8 mx-auto mb-4 text-brand-dark/40" />
        <h2 className="text-3xl font-serif">{socialProofSection.titlePrefix} <span className="italic">{socialProofSection.titleItalic}</span></h2>
        <p className="text-brand-dark/50 text-sm mt-2">{socialProofSection.handle}</p>
      </div>
      
      <div className="flex gap-4 px-6 overflow-x-auto pb-8 snap-x">
        {socialProofSection.images.map((src, index) => (
          <div key={index} className="min-w-[280px] md:min-w-[320px] aspect-square bg-brand-light snap-center shrink-0 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-brand-dark/50">
            <img 
              src={src} 
              alt={`Trabajo realizado ${index + 1}`} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300 motion-reduce:transition-none"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
