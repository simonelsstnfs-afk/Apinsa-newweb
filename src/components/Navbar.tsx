import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteData } from '../config/siteData';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { brand, navigation } = siteData;
  const Logo = brand.logoIcon;

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-white/80 py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {brand.logoUrl ? (
              <img src={brand.logoUrl} alt={brand.name} className="h-8 md:h-10 w-auto object-contain" />
            ) : (
              <div className="flex items-center gap-2 text-brand-dark">
                <Logo className="w-6 h-6" />
                <span className="font-sans font-medium tracking-wide text-lg">{brand.name}<span className="opacity-70">{brand.accent}</span></span>
              </div>
            )}
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-dark/70">
            {navigation.map((item, index) => (
              <a key={index} href={item.href} className="hover:text-brand-dark transition-colors focus:outline-none focus:ring-2 focus:ring-brand-dark/20 rounded px-2 py-1">{item.label}</a>
            ))}
          </div>

          <div className="hidden md:block">
            <a href="#contacto" className="text-sm font-medium text-brand-dark border-b border-brand-dark/30 pb-1 hover:border-brand-dark transition-colors focus:outline-none focus:ring-2 focus:ring-brand-dark/20 rounded px-2">
              Contactar
            </a>
          </div>

          <button 
            className="md:hidden text-brand-dark p-2 min-w-[44px] min-h-[44px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-brand-dark/20 rounded" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-brand-dark pt-24 px-6 md:hidden">
          <div className="flex flex-col gap-4 text-xl text-white font-serif">
            {navigation.map((item, index) => (
              <a key={index} href={item.href} onClick={() => setMobileMenuOpen(false)} className="p-3 focus:outline-none focus:ring-2 focus:ring-white/50 rounded">{item.label}</a>
            ))}
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="p-3 focus:outline-none focus:ring-2 focus:ring-white/50 rounded">Contactar</a>
          </div>
        </div>
      )}
    </>
  );
}
