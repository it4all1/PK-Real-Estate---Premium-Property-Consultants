
import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Our Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Active Projects</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We offer premium plots and property options in the most sought-after residential schemes in the twin cities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-navy group-hover:text-gold transition-colors">{project.title}</h3>
                  </div>
                  <div className="flex items-center text-slate-400 text-sm">
                    <MapPin size={16} className="mr-1" />
                    {project.location.split(',')[0]}
                  </div>
                </div>
                
                <p className="text-slate-600 mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                  <a 
                    href="#contact" 
                    className="flex items-center text-navy font-bold group-hover:gap-3 transition-all"
                  >
                    View Details
                    <ArrowRight size={18} className="ml-2 text-gold" />
                  </a>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Buy/Sell Only</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-navy p-10 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
          
          <h3 className="text-3xl font-bold text-white mb-4">Looking for something specific?</h3>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            Whether it is an investment plot or a future home, our consultants provide tailored recommendations based on your budget.
          </p>
          <a 
            href="#contact" 
            className="inline-block bg-gold text-navy px-10 py-4 rounded-sm font-bold transition-transform hover:scale-105"
          >
            Get Expert Advice
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
