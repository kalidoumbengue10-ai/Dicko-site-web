import React, { useState } from 'react';
import { DoorClosed, Layout, Store, Shield, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES_DATA } from '../data';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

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

  // Asymmetrical items matching reference:
  // Left: Large main item
  // Right: Smaller list items
  const featuredService = SERVICES_DATA[2]; // Vitrines
  const secondaryServices = [SERVICES_DATA[0], SERVICES_DATA[1], SERVICES_DATA[3]]; // Portes, Fenêtres, Garde-corps

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Line (Matching style of reference) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-8 h-8 rounded-full bg-brand-950 flex items-center justify-center text-white text-[10px] font-bold uppercase">
              01
            </div>
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-metal-500">Nos Solutions</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-950 tracking-tight">
            Menuiserie Conçue pour Tous Vos Besoins
          </h2>
        </div>

        {/* Asymmetrical Layout Section (Exact Match to "Programs" reference layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Large Visual Card (Matches "Rookie Ready" Card) */}
          <div className="lg:col-span-7 group relative h-[520px] rounded-3xl overflow-hidden shadow-lg bg-brand-950">
            <img
              src={featuredService.imageUrl}
              alt={featuredService.title}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Dark overlay with dynamic visual gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/40 to-transparent"></div>
            
            {/* Top Eyebrow Badges */}
            <div className="absolute top-6 left-6 flex space-x-2">
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold tracking-widest uppercase">
                Premium
              </span>
              <span className="px-3 py-1 rounded-full bg-sand-500 text-brand-950 text-[10px] font-bold tracking-widest uppercase">
                Vitrines
              </span>
            </div>

            {/* Bottom Content with Floating Arrow Button */}
            <div className="absolute bottom-0 inset-x-0 p-8 flex items-end justify-between">
              <div>
                <h3 className="font-display font-black text-3xl sm:text-4xl text-white mb-2 leading-tight">
                  {featuredService.title}
                </h3>
                <p className="text-metal-200 text-sm max-w-md font-sans">
                  {featuredService.description}
                </p>
              </div>
              
              {/* White Circular Floating Arrow Button (As in "Rookie Ready" card bottom-right) */}
              <button 
                onClick={() => handleScrollTo('#configurator')}
                className="w-12 h-12 rounded-full bg-white text-brand-950 hover:bg-sand-500 flex items-center justify-center transition-colors duration-300 shadow-md cursor-pointer shrink-0"
                aria-label="Calculer budget"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Side: Grid of smaller cards and text */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8">
            
            {/* Two Smaller Styled Cards (Matches "Slugger Squad" and "MVP Grind" smaller cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              
              {/* Small Card 1 */}
              <div className="bg-white border border-metal-100 rounded-2xl p-4 flex items-center space-x-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-brand-950">
                  <img 
                    src={secondaryServices[0].imageUrl} 
                    alt={secondaryServices[0].title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-950 text-sm">{secondaryServices[0].title}</h4>
                  <p className="text-metal-500 text-xs mt-0.5 line-clamp-1">{secondaryServices[0].description}</p>
                  <button 
                    onClick={() => handleScrollTo('#configurator')}
                    className="text-sand-600 text-[11px] font-bold hover:underline mt-1 block"
                  >
                    Calculer le budget →
                  </button>
                </div>
              </div>

              {/* Small Card 2 */}
              <div className="bg-white border border-metal-100 rounded-2xl p-4 flex items-center space-x-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-brand-950">
                  <img 
                    src={secondaryServices[1].imageUrl} 
                    alt={secondaryServices[1].title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-950 text-sm">{secondaryServices[1].title}</h4>
                  <p className="text-metal-500 text-xs mt-0.5 line-clamp-1">{secondaryServices[1].description}</p>
                  <button 
                    onClick={() => handleScrollTo('#configurator')}
                    className="text-sand-600 text-[11px] font-bold hover:underline mt-1 block"
                  >
                    Calculer le budget →
                  </button>
                </div>
              </div>

              {/* Small Card 3 */}
              <div className="bg-brand-950 text-white rounded-2xl p-4 flex items-center space-x-4 shadow-md hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-white">
                  <img 
                    src={secondaryServices[2].imageUrl} 
                    alt={secondaryServices[2].title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm">{secondaryServices[2].title}</h4>
                  <p className="text-metal-300 text-xs mt-0.5 line-clamp-1">{secondaryServices[2].description}</p>
                  <button 
                    onClick={() => handleScrollTo('#configurator')}
                    className="text-sand-400 text-[11px] font-bold hover:underline mt-1 block"
                  >
                    Calculer le budget →
                  </button>
                </div>
              </div>

            </div>

            {/* Pagination Controls and description text block at bottom-right (Exact reference replica) */}
            <div className="pt-4 border-t border-metal-100">
              <div className="flex items-center justify-between mb-4">
                {/* Micro pagination buttons */}
                <div className="flex space-x-2">
                  <button className="w-8 h-8 rounded-full border border-metal-200 hover:bg-brand-950 hover:text-white flex items-center justify-center text-brand-950 transition-colors cursor-pointer">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-brand-950 hover:bg-sand-500 text-white hover:text-brand-950 flex items-center justify-center transition-colors cursor-pointer">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-[10px] text-metal-400 font-sans tracking-widest uppercase">Savoir-faire artisanal</span>
              </div>
              <p className="font-sans text-xs text-metal-500 leading-relaxed">
                Chaque structure que nous assemblons est calibrée pour résister aux agressions climatiques tout en préservant une finesse esthétique inégalée. Nous façonnons le haut de gamme au millimètre près.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
