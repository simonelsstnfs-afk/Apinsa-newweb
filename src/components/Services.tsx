import React from 'react';
import { siteData } from '../config/siteData';

export function Services() {
  const { servicesSection } = siteData;

  return (
    <section id="servicios" className="bg-brand-sand py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">{servicesSection.titlePrefix} <span className="italic">{servicesSection.titleItalic}</span></h2>
            <p className="text-brand-dark/70 font-sans text-sm leading-relaxed max-w-sm">
              {servicesSection.subtitle}
            </p>
          </div>
          
          <div className="lg:col-span-8 flex flex-col gap-4">
            {servicesSection.services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="group bg-brand-light border border-brand-dark/10 p-8 hover:bg-white transition-colors cursor-pointer flex gap-6 items-start shadow-sm hover:shadow-md">
                  <div className="w-12 h-12 rounded-full border border-brand-accent/20 flex items-center justify-center shrink-0 group-hover:bg-brand-accent group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5 text-brand-dark" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl mb-2">{service.title}</h3>
                    <p className="text-brand-dark/60 text-sm font-sans leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
