import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Mission } from './components/Mission';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Clients } from './components/Clients';
import { FAQ } from './components/FAQ';
import { Blog } from './components/Blog';
import { InstagramGallery } from './components/InstagramGallery';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light selection:bg-brand-dark selection:text-white">
      <Navbar />
      <Hero />
      <Mission />
      <Services />
      <Process />
      <Clients />
      <FAQ />
      <Blog />
      <InstagramGallery />
      <Footer />
      <FloatingContact />
    </div>
  );
}
