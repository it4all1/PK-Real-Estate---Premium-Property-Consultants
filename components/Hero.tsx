
import React from 'react';
import { Phone, MessageCircle, Star, BadgeCheck } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Islamabad Properties" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-gold/20 border border-gold/40 px-4 py-1 rounded-full mb-6">
            <BadgeCheck className="text-gold" size={18} />
            <span className="text-gold font-bold text-sm tracking-widest uppercase">Authorized Faisal Town Consultant</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Elevating Your <br />
            <span className="text-gold">Property Experience</span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
            Trusted real estate experts specializing in buying and selling premium properties in Faisal Town and DHA. Let us help you secure your financial future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a 
              href={`tel:${BUSINESS_DETAILS.phone}`}
              className="px-8 py-4 bg-gold text-navy font-bold rounded-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              CALL NOW
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-sm backdrop-blur-sm transition-all border border-white/20 flex items-center justify-center"
            >
              GET CONSULTATION
            </a>
          </div>

          <div className="flex items-center space-x-6 text-white border-t border-white/10 pt-8">
            <div className="flex flex-col">
              <div className="flex text-gold mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill={s <= 4 ? "currentColor" : "none"} strokeWidth={2} />
                ))}
                <span className="ml-2 font-bold">{BUSINESS_DETAILS.rating}</span>
              </div>
              <span className="text-sm text-slate-400">Trusted by {BUSINESS_DETAILS.reviewsCount}+ Clients</span>
            </div>
            <div className="w-px h-10 bg-white/10 hidden sm:block"></div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold">Buying & Selling</span>
              <span className="text-sm text-slate-400">Residential & Commercial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
