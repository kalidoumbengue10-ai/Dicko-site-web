import React, { useState } from 'react';
import { ChevronRight, Plus, Minus, ArrowRight } from 'lucide-react';

export default function Process() {
  const [expandedStep, setExpandedStep] = useState<number>(0);

  const steps = [
    {
      number: '01',
      title: 'Prise de Mesures sur Site',
      desc: 'Pour garantir un ajustement chirurgical, nos techniciens se déplacent chez vous à Kolda et alentours pour prendre les cotes au millimètre près.',
      btnLabel: 'Réserver une mesure',
    },
    {
      number: '02',
      title: 'Étude & Devis Personnalisé',
      desc: 'Nous modélisons votre projet et vous fournissons une estimation claire, précise et 100% gratuite, sans aucun frais caché.',
      btnLabel: 'Voir un exemple',
    },
    {
      number: '03',
      title: 'Fabrication Locale à Kolda',
      desc: 'Vos profilés sont découpés, fraisés et assemblés à la main dans notre atelier koldois avec des vitrages certifiés robustes.',
      btnLabel: 'Visiter l’Atelier',
    },
    {
      number: '04',
      title: 'Pose Rigoureuse & Étanchéité',
      desc: 'Nos poseurs expérimentés fixent, isolent et peaufinent les finitions de votre nouvel ouvrage pour une fluidité d’usage durable.',
      btnLabel: 'Commencer mon projet',
    },
  ];

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="method" className="py-24 bg-white border-t border-metal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-4 mb-16">
          <div className="w-8 h-8 rounded-full bg-brand-950 flex items-center justify-center text-white text-[10px] font-bold uppercase">
            02
          </div>
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-metal-500">Plan d'action</span>
        </div>

        {/* Split Layout Section (Exact replica of Reference's Schedule Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (Heading, text and Large Image) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display font-black text-4xl sm:text-5xl text-brand-950 tracking-tight leading-[1.1]">
              Précision en Action : Notre Planification
            </h2>
            <p className="font-sans text-sm text-metal-500 leading-relaxed max-w-md">
              Chaque étape de la vie de vos profilés d’aluminium est jalonnée de contrôles qualité stricts pour une longévité garantie.
            </p>
            
            {/* Large layout image with curved borders (Matches Schedule layout image) */}
            <div className="relative h-72 sm:h-80 rounded-3xl overflow-hidden shadow-md bg-brand-950">
              <img
                src="/src/assets/images/hero_artisan_1784138405794.jpg"
                alt="Processus Dicko Aluminium"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 to-transparent"></div>
            </div>
          </div>

          {/* Right Column (Interactive Progress Accordion Rows) */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="divide-y divide-metal-100">
              {steps.map((step, idx) => {
                const isExpanded = expandedStep === idx;
                return (
                  <div key={step.number} className="py-4 first:pt-0 last:pb-0">
                    <button
                      onClick={() => setExpandedStep(isExpanded ? -1 : idx)}
                      className="w-full flex items-center justify-between text-left focus:outline-none py-3 group cursor-pointer"
                    >
                      <div className="flex items-center space-x-6">
                        {/* Progressive Step Number */}
                        <span className="font-sans font-black text-sm text-metal-400 group-hover:text-brand-950 transition-colors">
                          {step.number}
                        </span>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-brand-950 group-hover:text-sand-600 transition-colors">
                          {step.title}
                        </h3>
                      </div>
                      
                      {/* Plus/Minus circle badge toggler (Matches collapsed rows) */}
                      <div className={`w-8 h-8 rounded-full border border-metal-200 flex items-center justify-center transition-colors text-brand-950 ${isExpanded ? 'bg-brand-950 text-white' : 'bg-white group-hover:bg-metal-50'}`}>
                        {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>

                    {/* Expandable Panel container */}
                    <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-60 opacity-100 mt-2 pl-12 pr-4' : 'max-h-0 opacity-0'}`}>
                      <p className="font-sans text-xs sm:text-sm text-metal-500 leading-relaxed mb-4">
                        {step.desc}
                      </p>
                      
                      {/* Accordion interior CTA button */}
                      <button
                        onClick={() => handleScrollTo('#contact')}
                        className="bg-metal-50 hover:bg-sand-500 hover:text-brand-950 text-brand-950 font-sans font-semibold text-xs px-5 py-2.5 rounded-full border border-metal-200 transition-all cursor-pointer"
                      >
                        {step.btnLabel}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom-Right "Rejoindre l'aventure" pill button (Exact reference match) */}
            <div className="pt-8 flex justify-end">
              <button
                onClick={() => handleScrollTo('#contact')}
                className="bg-brand-950 hover:bg-sand-500 text-white hover:text-brand-950 px-6 py-3 rounded-full font-sans font-bold text-xs transition-all duration-300 flex items-center space-x-2 cursor-pointer shadow-sm group"
              >
                <span>Démarrer un projet</span>
                <div className="w-4 h-4 rounded-full bg-white text-brand-950 flex items-center justify-center font-bold text-[8px] group-hover:bg-brand-950 group-hover:text-white">
                  →
                </div>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
