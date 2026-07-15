import { Sliders, Wrench, ShieldAlert, Sparkles } from 'lucide-react';

export default function TrustBanner() {
  const pillars = [
    {
      icon: Sliders,
      title: '100% Sur Mesure',
      desc: 'Adapté à vos ouvertures',
    },
    {
      icon: Wrench,
      title: 'Mesures Précises',
      desc: 'Zéro jeu, finitions étanches',
    },
    {
      icon: Sparkles,
      title: 'Fabrication Locale',
      desc: 'Atelier basé à Kolda',
    },
    {
      icon: ShieldAlert,
      title: 'Garantie Robustesse',
      desc: 'Verre trempé et profilés robustes',
    },
  ];

  return (
    <div className="relative z-30 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-brand-900 border border-metal-200/10 rounded-2xl shadow-xl py-6 px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`flex items-start space-x-4 ${
                  idx > 0 ? 'pt-6 lg:pt-0 lg:pl-8' : ''
                }`}
              >
                <div className="p-2.5 bg-sand-500/10 rounded-xl text-sand-500 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-metal-500 mt-1">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
