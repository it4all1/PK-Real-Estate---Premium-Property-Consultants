
import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={(e) => handleNavClick(e as any, 'home')}>
          <div className="w-10 h-10 gold-gradient rounded-sm flex items-center justify-center font-bold text-navy text-xl">PK</div>
          <div className="flex flex-col">
            <span className={`brand-font font-bold text-xl leading-none text-white`}>
              PK Real Estate
            </span>
            <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Authorized Consultant</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`} 
              onClick={(e) => handleNavClick(e, link.id)}
              className="text-white hover:text-gold transition-colors font-medium text-sm uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:${BUSINESS_DETAILS.phone}`}
            className="bg-gold text-navy px-5 py-2 rounded-sm font-bold text-sm hover:brightness-110 transition-all flex items-center gap-2"
          >
            <Phone size={16} />
            CALL NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-navy z-40 lg:hidden transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`} 
              className="text-white text-2xl font-medium hover:text-gold"
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col space-y-4 pt-4">
            <a 
              href={`tel:${BUSINESS_DETAILS.phone}`}
              className="bg-gold text-navy px-10 py-4 rounded-sm font-bold text-lg flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              {BUSINESS_DETAILS.phone}
            </a>
            <a 
              href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`}
              className="bg-green-600 text-white px-10 py-4 rounded-sm font-bold text-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              WHATSAPP
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
