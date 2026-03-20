import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../config/siteData';

export function Blog() {
  const { blogSection } = siteData;

  return (
    <section id="blog" className="py-24 bg-brand-sand">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif mb-4">{blogSection.titlePrefix} <span className="italic">{blogSection.titleItalic}</span></h2>
            <p className="text-brand-dark/60 font-sans text-sm">{blogSection.subtitle}</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-medium border-b border-brand-dark pb-1 hover:text-brand-dark/70 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-dark/30 rounded px-1">
            Ver todos los artículos <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogSection.posts.map((post, i) => (
            <a href={`#blog-${i}`} key={i} className="group cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-dark/50 rounded-lg p-2 -m-2 block">
              <div className="overflow-hidden mb-4 aspect-[4/3] rounded-lg">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 motion-reduce:transition-none"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xs font-sans uppercase tracking-wider text-brand-dark/70 mb-2 block">{post.tag}</span>
              <h3 className="font-serif text-xl group-hover:text-brand-dark/70 transition-colors">{post.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
