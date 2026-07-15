import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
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
    <section
      id="top"
      className="relative min-h-screen flex items-center bg-brand-950 text-white pt-32 pb-20 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_artisan_1784138405794.jpg"
          alt="Artisan Dicko Aluminium assemblant un cadre de porte vitrée à Kolda"
          className="w-full h-full object-cover object-center opacity-40 scale-100"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic dark gradients for absolute contrast and high-end depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/70 to-brand-950/30 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/30 to-transparent z-10"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-between min-h-[calc(100vh-13rem)]">
        
        {/* Top-Left Trust Group (Matching the baseball reference top-left widget) */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 max-w-2xl mt-4">
          <div className="flex -space-x-2.5">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120"
              alt="Client"
              className="w-9 h-9 rounded-full border-2 border-brand-950 object-cover"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120"
              alt="Client"
              className="w-9 h-9 rounded-full border-2 border-brand-950 object-cover"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120"
              alt="Client"
              className="w-9 h-9 rounded-full border-2 border-brand-950 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs text-metal-300 font-sans leading-relaxed">
            <span className="text-sand-400 font-bold underline decoration-sand-400/40">Le choix de la rigueur et de la durabilité</span> pour tous vos chantiers de vitrerie et menuiserie aluminium haut de gamme à Kolda.
          </p>
        </div>

        {/* Big Bold Bottom-Left Typography (Matching the layout exactly) */}
        <div className="mt-auto pt-24 max-w-3xl">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-7xl tracking-tight text-white leading-[1.08] mb-8">
            Rejoignez une Vision <br />
            d'Excellence pour <br />
            vos Menuiseries !
          </h1>

          <div className="flex flex-wrap items-center gap-4">
            {/* Pill CTA button with arrow inside small circle (as in reference image) */}
            <button
              onClick={() => handleScrollTo('#contact')}
              className="bg-white hover:bg-sand-500 text-brand-950 px-6 py-3 rounded-full font-sans font-bold text-sm transition-all duration-300 flex items-center space-x-3 shadow-lg group cursor-pointer"
            >
              <span>Créer mon projet</span>
              <div className="w-5 h-5 rounded-full bg-brand-950 flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-3 h-3" />
              </div>
            </button>
          </div>
        </div>

        {/* Bottom-Right "Scroll Down / Faire défiler" indicator */}
        <div className="absolute right-4 sm:right-8 bottom-0 flex items-center space-x-2 text-xs text-metal-400 font-sans tracking-wider uppercase animate-bounce cursor-pointer"
             onClick={() => handleScrollTo('#services')}>
          <span>Faire défiler</span>
          <ChevronDown className="w-4 h-4" />
        </div>

      </div>
    </section>
  );
}
