
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_DETAILS } from './constants';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <Reviews />
        <Gallery />
        <Contact />
      </main>

      <Footer />

      {/* Persistent Call CTAs for Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-navy/90 backdrop-blur-md border-t border-white/10 flex">
        <a 
          href={`tel:${BUSINESS_DETAILS.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-4 text-white font-bold border-r border-white/10"
        >
          <Phone size={18} />
          CALL
        </a>
        <a 
          href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`}
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-green-600 text-white font-bold"
        >
          <MessageCircle size={18} />
          WHATSAPP
        </a>
      </div>

      <AIConsultant />
    </div>
  );
};

export default App;
