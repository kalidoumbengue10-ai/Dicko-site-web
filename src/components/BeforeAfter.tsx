import { useState, useRef, useEffect } from 'react';
import { Sliders } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-24 bg-brand-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold text-sand-500 uppercase tracking-widest block mb-3">
            Preuve de Qualité
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Visualisez la transformation d’un commerce
          </h2>
          <p className="font-sans text-base text-metal-500 leading-relaxed max-w-xl mx-auto">
            Glissez le curseur central pour comparer une ancienne installation commerciale avec une vitrine en aluminium sur mesure posée par nos équipes.
          </p>
        </div>

        {/* Interactive Slider Container */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            className="relative h-[300px] sm:h-[450px] rounded-2xl overflow-hidden shadow-2xl select-none cursor-ew-resize border border-white/10"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            {/* Before Image (Old / Mock placeholder) */}
            <div className="absolute inset-0 z-0">
              {/* Using picsum with a greyscale, dark, blurred or industrial look to simulate a worn facade */}
              <img
                src="https://picsum.photos/seed/old-facade/900/600?grayscale&blur=2"
                alt="Ancienne devanture en bois usé et tôle rouillée"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Label */}
              <div className="absolute left-6 bottom-6 bg-brand-950/90 text-white border border-white/10 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                Avant : Façade Vétuste
              </div>
            </div>

            {/* After Image (New Dicko storefront) with clipping */}
            <div
              className="absolute inset-y-0 left-0 right-0 z-10 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-0 w-[900px] sm:w-[100%] h-[300px] sm:h-[450px] min-w-full">
                {/* Real generated vitrine image */}
                <img
                  src="/src/assets/images/vitrine_magasin_1784138449224.jpg"
                  alt="Nouvelle vitrine en aluminium gris anthracite par Dicko Aluminium"
                  className="w-full h-full object-cover"
                  style={{
                    width: containerRef.current?.getBoundingClientRect().width || '100%',
                    height: '100%',
                  }}
                  referrerPolicy="no-referrer"
                />
                {/* Label */}
                <div className="absolute right-6 bottom-6 bg-sand-500 text-brand-950 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest shadow-md">
                  Après : Pose Dicko Aluminium
                </div>
              </div>
            </div>

            {/* Slider Divider bar and handle */}
            <div
              className="absolute top-0 bottom-0 z-20 w-1 bg-sand-500 cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Handle badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-sand-500 text-brand-950 p-2 rounded-full shadow-2xl border-4 border-brand-950 transition-transform duration-150 hover:scale-110 active:scale-95">
                <Sliders className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Slider helper text */}
          <div className="mt-6 flex justify-between items-center px-4">
            <span className="text-xs sm:text-sm text-metal-500 font-medium">← Glissez à gauche (Avant)</span>
            <span className="text-xs sm:text-sm text-sand-500 font-bold">Glissez à droite (Après) →</span>
          </div>

          {/* Impact summary points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 border-t border-white/10 pt-10">
            <div className="text-center sm:text-left">
              <h4 className="font-display font-bold text-lg text-sand-500 mb-2">Modernisation immédiate</h4>
              <p className="font-sans text-sm text-metal-500">Un commerce propre et élégant augmente l’attractivité des clients de plus de 40%.</p>
            </div>
            <div className="text-center sm:text-left border-y sm:border-y-0 sm:border-x border-white/10 py-6 sm:py-0 sm:px-6">
              <h4 className="font-display font-bold text-lg text-sand-500 mb-2">Sécurité accrue</h4>
              <p className="font-sans text-sm text-metal-500">Verre feuilleté de sécurité combiné à des profilés en aluminium robustes anti-effraction.</p>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-display font-bold text-lg text-sand-500 mb-2">Clarté naturelle</h4>
              <p className="font-sans text-sm text-metal-500">Valorisation optimale de l’espace intérieur et de vos produits grâce au verre premium.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
