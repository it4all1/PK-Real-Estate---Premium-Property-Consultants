
import React from 'react';
import { MapPin, Phone, Clock, Mail, Send, MessageCircle } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your interest! We will contact you shortly.");
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Contact Info */}
            <div className="bg-navy p-10 md:p-16 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -mr-32 -mt-32"></div>
              
              <h2 className="text-4xl font-bold mb-8 relative z-10">Get in Touch</h2>
              <p className="text-slate-400 mb-12 relative z-10">
                Have questions about Faisal Town or DHA? Our experts are ready to guide you through your investment journey.
              </p>

              <div className="space-y-8 relative z-10">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Location</h4>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      {BUSINESS_DETAILS.address}<br />
                      Located in {BUSINESS_DETAILS.locationIn}
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                    <p className="text-slate-400 font-bold">{BUSINESS_DETAILS.phone}</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <Clock className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Working Hours</h4>
                    <p className="text-slate-400">{BUSINESS_DETAILS.hours}</p>
                    <p className="text-xs text-gold uppercase tracking-widest mt-1">Available for phone consultations 24/7</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 relative z-10">
                <h4 className="font-bold text-sm uppercase tracking-widest text-gold mb-6">Quick Connect</h4>
                <div className="flex gap-4">
                  <a href={`tel:${BUSINESS_DETAILS.phone}`} className="p-4 bg-white/5 rounded-full hover:bg-gold hover:text-navy transition-all border border-white/10">
                    <Phone size={20} />
                  </a>
                  <a href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`} className="p-4 bg-white/5 rounded-full hover:bg-green-600 transition-all border border-white/10">
                    <MessageCircle size={20} />
                  </a>
                  <a href={`mailto:${BUSINESS_DETAILS.email}`} className="p-4 bg-white/5 rounded-full hover:bg-white hover:text-navy transition-all border border-white/10">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form / Map */}
            <div className="p-10 md:p-16 bg-white">
              <h3 className="text-2xl font-bold text-navy mb-8">Send a Consultation Request</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Phone</label>
                    <input type="tel" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all" placeholder="03xx xxxxxxx" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Interested Project</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all">
                    <option>Faisal Town Phase 1</option>
                    <option>Faisal Town Phase 2</option>
                    <option>Faisal Hills</option>
                    <option>DHA Islamabad/Rawalpindi</option>
                    <option>Other Investment Opportunity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded focus:ring-2 focus:ring-gold/20 focus:border-gold outline-none transition-all" placeholder="Tell us about your property requirements..."></textarea>
                </div>
                <button type="submit" className="w-full bg-navy text-white font-bold py-4 rounded-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                  <Send size={18} />
                  SEND REQUEST
                </button>
              </form>

              <div className="mt-12">
                <div className="rounded-lg overflow-hidden h-64 border border-slate-200 bg-slate-100 flex items-center justify-center relative">
                   {/* Placeholder for real Google Map iframe - in real app would use Google Maps API or Embed */}
                   <div className="absolute inset-0 bg-slate-200">
                     <iframe 
                      title="map"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.646870002821!2d73.0768725!3d33.5234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDMxJzI0LjQiTiA3M8KwMDQnMzYuNyJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" 
                      className="w-full h-full grayscale"
                      frameBorder="0" 
                      allowFullScreen
                    ></iframe>
                   </div>
                   <div className="relative z-10 bg-navy/90 text-white px-6 py-2 rounded-full text-xs font-bold border border-gold/30">
                     Visit our Office at Bahria Town Phase 7
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
