
import React from 'react';
import { BUSINESS_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 gold-gradient rounded-sm flex items-center justify-center font-bold text-navy text-xl">PK</div>
              <span className="brand-font font-bold text-2xl">PK Real Estate</span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Authorized property consultants for Faisal Town and DHA. We bridge the gap between premium properties and potential owners.
            </p>
            <div className="text-gold font-bold text-sm tracking-widest uppercase">
              Buying & Selling Specialist
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8 border-b border-gold w-max pb-2">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#projects" className="hover:text-gold transition-colors">Active Projects</a></li>
              <li><a href="#reviews" className="hover:text-gold transition-colors">Client Reviews</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8 border-b border-gold w-max pb-2">Major Projects</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#projects" className="hover:text-gold transition-colors">Faisal Town Phase 1</a></li>
              <li><a href="#projects" className="hover:text-gold transition-colors">Faisal Town Phase 2</a></li>
              <li><a href="#projects" className="hover:text-gold transition-colors">Faisal Hills</a></li>
              <li><a href="#projects" className="hover:text-gold transition-colors">DHA Phase 1-9</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8 border-b border-gold w-max pb-2">Connect</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex flex-col">
                <span className="text-white font-bold text-sm">Call Us</span>
                <span>{BUSINESS_DETAILS.phone}</span>
              </li>
              <li className="flex flex-col">
                <span className="text-white font-bold text-sm">Location</span>
                <span className="text-xs leading-relaxed">{BUSINESS_DETAILS.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} PK Real Estate. All Rights Reserved.
          </div>
          <div className="flex gap-8 text-xs text-slate-500 uppercase tracking-widest">
            <span>Authorised Faisal Town Consultant</span>
            <span className="text-red-400">No Rental/Lease Deals</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
