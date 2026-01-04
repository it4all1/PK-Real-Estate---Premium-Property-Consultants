
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS, BUSINESS_DETAILS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-navy text-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 opacity-5">
        <Quote size={200} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Client Feedback</span>
            <h2 className="text-4xl md:text-5xl font-bold">What Our Clients Say</h2>
          </div>
          
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-lg border border-white/10 text-center min-w-[200px]">
            <div className="text-4xl font-bold text-gold mb-1">{BUSINESS_DETAILS.rating}</div>
            <div className="flex justify-center text-gold mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={20} fill="currentColor" />
              ))}
            </div>
            <div className="text-sm text-slate-400">Average based on {BUSINESS_DETAILS.reviewsCount} Google Reviews</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/5 border border-white/10 p-8 rounded-xl hover:bg-white/10 transition-colors">
              <div className="flex text-gold mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill={s <= testimonial.rating ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="text-slate-300 italic mb-6 leading-relaxed">"{testimonial.comment}"</p>
              <div className="flex justify-between items-center pt-6 border-t border-white/10">
                <span className="font-bold text-white">{testimonial.name}</span>
                <span className="text-xs text-slate-500 uppercase font-semibold">{testimonial.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-400">Verified reviews from our valued clients in Islamabad & Rawalpindi.</p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
