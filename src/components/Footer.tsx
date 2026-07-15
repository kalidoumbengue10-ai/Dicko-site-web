import React from 'react';
import { ArrowUp, Hammer, Shield, Store } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Calculateur', href: '#configurator' },
    { label: 'Galerie', href: '#portfolio' },
    { label: 'Notre Méthode', href: '#method' },
    { label: 'Atelier', href: '#about' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5 relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section matching baseball Footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 mb-10 items-start">
          
          {/* Top Left: Slugger-like Logo badge and description motto */}
          <div className="md:col-span-8 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
              <div className="w-5 h-5 rounded-full bg-sand-500 flex items-center justify-center text-brand-950 text-[10px] font-black">
                D
              </div>
              <span className="font-display font-black text-xs uppercase tracking-widest text-white">Dicko Aluminium</span>
            </div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-white leading-tight max-w-xl">
              Nous sommes dédiés à façonner des menuiseries d'excellence en aluminium et verre pour tous les projets de la Casamance.
            </h3>
          </div>

          {/* Top Right: Styled golden box representing work tools / frames (Matches "Slugger" Yellow graphic container) */}
          <div className="md:col-span-4 flex md:justify-end">
            <div className="bg-sand-500 text-brand-950 p-6 rounded-3xl w-full max-w-[280px] shadow-lg transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase font-black tracking-widest text-brand-900 font-sans">Dicko Kolda</span>
                <Hammer className="w-5 h-5 text-brand-900" />
              </div>
              <p className="font-display font-black text-lg leading-snug text-brand-950">
                L'art du verre et de l'aluminium sur mesure.
              </p>
              <div className="mt-4 flex space-x-2">
                <div className="w-8 h-8 rounded-full bg-brand-950/10 flex items-center justify-center text-brand-950">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-950/10 flex items-center justify-center text-brand-950">
                  <Store className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Middle Section: Contacts in a single elegant horizontal row */}
        <div className="border-t border-white/10 py-6 text-center text-xs sm:text-sm text-metal-400 font-sans font-medium flex flex-col md:flex-row items-center justify-center md:space-x-8 space-y-2 md:space-y-0">
          <span>Grand Boulevard de l'Artisanat, Kolda, Sénégal</span>
          <span className="hidden md:inline text-white/30">•</span>
          <span>+221 77 555 00 00</span>
          <span className="hidden md:inline text-white/30">•</span>
          <span>contact@dickoaluminium.com</span>
        </div>

        {/* Bottom Section: Copyright on left, Nav capsules on right */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] text-metal-500 font-sans font-medium">
          
          <div>
            &copy; {new Date().getFullYear()} Dicko Aluminium. Tous droits réservés.
          </div>

          {/* Pill Outline boundaries for Navigation Links (Matches Reference layout bottom right) */}
          <div className="flex flex-wrap gap-2 items-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="border border-white/10 hover:border-white hover:text-white rounded-full px-4 py-1.5 transition-colors duration-200 uppercase tracking-widest text-[9px] font-bold"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={handleScrollToTop}
              className="border border-sand-500 text-sand-500 hover:bg-sand-500 hover:text-brand-950 rounded-full p-1.5 transition-colors cursor-pointer"
              aria-label="Retourner en haut"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
