import React from 'react';
import { siteData } from '../config/siteData';

export function Footer() {
  const { brand, footer, contact } = siteData;
  const Logo = brand.logoIcon;

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              {brand.logoUrl ? (
                <img src={brand.logoUrl} alt={brand.name} className="h-10 md:h-12 w-auto object-contain brightness-0 invert" />
              ) : (
                <div className="flex items-center gap-2 text-white">
                  <Logo className="w-6 h-6" />
                  <span className="font-sans font-medium tracking-wide text-lg">{brand.name}<span className="opacity-70">{brand.accent}</span></span>
                </div>
              )}
            </div>
            <p className="text-white/70 text-sm max-w-sm mb-8">
              {footer.description}
            </p>
            <button className="bg-white text-brand-dark px-6 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-dark min-h-[44px]">
              {footer.cta}
            </button>
          </div>
          
          <div>
            <h3 className="font-serif text-lg mb-4 text-white">Servicios</h3>
            <ul className="space-y-3 text-sm text-white/70">
              {footer.servicesLinks.map((link, i) => (
                <li key={i}><a href={link.href} className="hover:text-white transition-colors p-1 -m-1 focus:outline-none focus:ring-2 focus:ring-white/50 rounded inline-block">{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-4 text-white">Contacto</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>{contact.address}</li>
              <li>{contact.email}</li>
              <li>{contact.phone}</li>
              <li>{contact.schedule}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/70">
          <p>&copy; {new Date().getFullYear()} {footer.copyright}</p>
          <div className="flex gap-4">
            {footer.legalLinks.map((link, i) => (
              <a key={i} href={link.href} className="hover:text-white p-1 -m-1 focus:outline-none focus:ring-2 focus:ring-white/50 rounded">{link.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
