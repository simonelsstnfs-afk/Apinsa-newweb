import React from 'react';
import { siteData } from '../config/siteData';

export function FloatingContact() {
  const { contact } = siteData;
  const WhatsAppIcon = contact.whatsappIcon;

  return (
    <a 
      href={`https://wa.me/${contact.phoneWhatsApp}`} 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-brand-green text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center group focus:outline-none focus:ring-4 focus:ring-brand-green/50 motion-reduce:transition-none"
      aria-label="Contactar por WhatsApp"
    >
      <WhatsAppIcon className="w-6 h-6" />
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-brand-dark text-sm font-medium px-3 py-1.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none" aria-hidden="true">
        {contact.whatsappTooltip}
      </span>
    </a>
  );
}
