import { ArrowRight, Wrench, Shield, Award, Star } from 'lucide-react';

export default function Introduction() {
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
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header line matching reference: "About" on left, "En savoir plus ->" on right */}
        <div className="flex items-center justify-between border-b border-metal-100 pb-6 mb-16">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-950"></div>
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-950">Atelier</span>
          </div>
          <button 
            onClick={() => handleScrollTo('#contact')}
            className="flex items-center space-x-1.5 text-xs font-bold text-brand-950 hover:text-sand-600 transition-colors uppercase tracking-wider group"
          >
            <span>Nous Contacter</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Editorial Text with Inline Icon Badges (Matching the baseball reference) */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="font-display font-medium text-2xl sm:text-3xl lg:text-4xl text-brand-950 leading-[1.6] sm:leading-[1.7]">
            Nous concevons des ouvrages d'exception en{' '}
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-sand-100 text-sand-800 text-base sm:text-xl font-bold border border-sand-200 mx-1 transform -translate-y-0.5">
              <span className="mr-1.5">Aluminium</span>
              <Wrench className="w-4 h-4 text-sand-600" />
            </span>{' '}
            à{' '}
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-base sm:text-xl font-bold border border-amber-200 mx-1 transform -translate-y-0.5">
              <span className="mr-1.5">Kolda</span>
              <span className="text-xs">📍</span>
            </span>{' '}, 
            répondant aux demandes les plus exigeantes de la Casamance. De la fabrication sur mesure de{' '}
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-base sm:text-xl font-bold border border-brand-200 mx-1 transform -translate-y-0.5">
              <span className="mr-1.5">Portes</span>
              <Shield className="w-4 h-4 text-brand-600" />
            </span>{' '}
            modernes aux{' '}
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-sand-500 text-brand-950 text-base sm:text-xl font-black border border-sand-600 mx-1 transform -translate-y-0.5 shadow-sm">
              <span>Vitrines</span>
              <Star className="w-4 h-4 ml-1.5 fill-brand-950" />
            </span>{' '}
            de commerces, nous créons l'ajustement parfait pour{' '}
            <span className="text-sand-600 font-bold underline decoration-sand-500/30">
              sécuriser et sublimer vos espaces de vie et de travail
            </span>.
          </p>
        </div>

        {/* Central Geometric Divider matching reference exactly */}
        <div className="flex items-center justify-center space-x-4">
          <div className="h-[1px] bg-metal-200 w-16 sm:w-24"></div>
          <div className="w-9 h-9 rounded-full border border-metal-200 flex items-center justify-center bg-white shadow-sm text-brand-950">
            <Award className="w-4 h-4" />
          </div>
          <div className="h-[1px] bg-metal-200 w-16 sm:w-24"></div>
        </div>

      </div>
    </section>
  );
}
