
import React from 'react';
import { ShieldCheck, UserCheck, TrendingUp, Ban } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <ShieldCheck className="text-gold" size={32} />,
      title: "Authorized Experts",
      description: "Official consultants for Faisal Town Group, ensuring you get direct and valid information."
    },
    {
      icon: <UserCheck className="text-gold" size={32} />,
      title: "Customer First",
      description: "Our approach is built on your needs, offering tailored advice for your investment goals."
    },
    {
      icon: <TrendingUp className="text-gold" size={32} />,
      title: "Market Insights",
      description: "Deep knowledge of Islamabad and Rawalpindi property trends to maximize your returns."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1000" 
                alt="Expert Real Estate Consultation" 
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 gold-gradient -z-10 rounded-lg"></div>
            </div>
            <div className="absolute bottom-10 -left-10 bg-navy p-8 rounded-lg shadow-xl text-white hidden md:block">
              <div className="text-4xl font-bold text-gold mb-1">10+</div>
              <div className="text-sm uppercase tracking-widest font-semibold">Years Experience</div>
            </div>
          </div>

          <div>
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">About PK Real Estate</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-8 leading-tight">
              A Legacy of Trust in <br /> 
              Islamabad Real Estate
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              PK Real Estate is not just a consultancy; we are your partners in wealth creation through property. Based in Bahria Town Phase 7, we have built a reputation for transparency, integrity, and unparalleled market expertise in Islamabad and Rawalpindi.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-8 mb-10">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="shrink-0">{feature.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-2">{feature.title}</h3>
                    <p className="text-slate-500">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg flex items-start gap-4">
              <Ban className="text-red-500 shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-bold text-red-900 mb-1">Important Disclaimer</h4>
                <p className="text-red-700 text-sm">
                  We specialize exclusively in <strong>Buying and Selling</strong> of properties. We do not deal in rental or lease properties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
