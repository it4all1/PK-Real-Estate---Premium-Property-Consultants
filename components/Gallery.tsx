
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Visual Tour</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Property Gallery</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Take a look at some of the premium developments and offices we work with. Real spaces, real opportunities.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {GALLERY_IMAGES.map((img) => (
            <div key={img.id} className="break-inside-avoid overflow-hidden rounded-lg group">
              <img 
                src={img.url} 
                alt={img.alt} 
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500 rounded-lg shadow-md cursor-zoom-in"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
