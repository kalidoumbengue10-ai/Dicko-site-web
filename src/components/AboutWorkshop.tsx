import { MapPin, Clock, CheckCircle2, Award, Users } from 'lucide-react';

export default function AboutWorkshop() {
  const stats = [
    { label: 'Ouvrages posés', value: '150+', icon: CheckCircle2 },
    { label: 'Atelier local', value: 'Kolda', icon: MapPin },
    { label: 'Équipe qualifiée', value: '7 Artisans', icon: Users },
    { label: 'Réactivité WhatsApp', value: '< 2 Heures', icon: Clock },
  ];

  return (
    <section id="about" className="py-24 bg-white border-t border-metal-200/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Text Description (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-sm font-extrabold text-sand-500 uppercase tracking-widest block mb-3">
                L’Atelier Dicko
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-900 tracking-tight leading-tight">
                Un savoir-faire local au service <br className="hidden sm:block" />
                de vos projets à Kolda
              </h2>
            </div>

            <div className="flex justify-start items-center space-x-2">
              <div className="w-12 h-0.5 bg-metal-200"></div>
              <div className="w-2 h-2 bg-sand-500 rotate-45"></div>
              <div className="w-12 h-0.5 bg-metal-200"></div>
            </div>

            <p className="font-sans text-base sm:text-lg text-ink/80 leading-relaxed">
              Basé au cœur de Kolda, <strong>Dicko Aluminium</strong> est né d’une volonté simple : offrir aux habitants, commerçants et entrepreneurs de la région une menuiserie aluminium de qualité supérieure, sans les contraintes de transport et de délais des grandes capitales.
            </p>

            <p className="font-sans text-sm sm:text-base text-ink/70 leading-relaxed">
              Nous sélectionnons rigoureusement nos profilés d’aluminium et nos vitrages de sécurité pour garantir la longévité de chaque fenêtre, porte ou garde-corps face aux conditions climatiques de la Casamance. De plus, notre proximité vous assure un service après-vente ultra-réactif et des ajustements sur place à tout moment.
            </p>

            {/* List of bullet proofs */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6 font-sans text-sm font-medium text-brand-900">
              <li className="flex items-center space-x-2.5">
                <Award className="w-5 h-5 text-sand-500 shrink-0" />
                <span>Profilés aluminium laqués inoxydables</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Award className="w-5 h-5 text-sand-500 shrink-0" />
                <span>Double vitrage isolant sur demande</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Award className="w-5 h-5 text-sand-500 shrink-0" />
                <span>Soudure et joints d’étanchéité étanches</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Award className="w-5 h-5 text-sand-500 shrink-0" />
                <span>Service après-vente sous 48h à Kolda</span>
              </li>
            </ul>
          </div>

          {/* RIGHT: Stats Grid & Imagery (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-surface border border-metal-200/40 rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center justify-center space-y-3.5 transition-colors duration-200 hover:bg-brand-950 hover:text-white hover:border-brand-950 group"
                >
                  <div className="p-3 bg-brand-900 text-white rounded-xl group-hover:bg-sand-500 group-hover:text-brand-950 transition-colors duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-display font-extrabold text-2xl sm:text-3xl text-brand-900 group-hover:text-white transition-colors">
                      {stat.value}
                    </span>
                    <span className="block font-sans text-xs sm:text-sm text-ink/60 group-hover:text-metal-500 transition-colors mt-1 font-semibold">
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Micro-map simulation or workshop coordinates */}
            <div className="col-span-2 bg-brand-900 text-white p-5 rounded-2xl border border-white/5 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sand-500 block">
                Coordonnées de l’Atelier
              </span>
              <p className="font-display font-bold text-sm text-white">
                Dicko Aluminium, Grand Boulevard de Kolda
              </p>
              <p className="font-sans text-xs text-metal-500 leading-relaxed">
                Ouvert du Lundi au Samedi de 8h00 à 18h30. Visites bienvenues pour examiner nos modèles de cadres d’aluminium exposés.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
