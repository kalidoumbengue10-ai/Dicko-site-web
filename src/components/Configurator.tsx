import { useState, useEffect } from 'react';
import { Calculator, MessageSquare, Info, Sparkles, Sliders } from 'lucide-react';

interface ProductPreset {
  id: string;
  name: string;
  basePricePerSqm: number; // in FCFA
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
  defaultWidth: number;
  defaultHeight: number;
  options: string[];
}

const PRODUCT_PRESETS: { [key: string]: ProductPreset } = {
  portes: {
    id: 'portes',
    name: 'Porte Aluminium',
    basePricePerSqm: 120000,
    minWidth: 80,
    maxWidth: 240,
    minHeight: 180,
    maxHeight: 280,
    defaultWidth: 90,
    defaultHeight: 210,
    options: ['Battante simple', 'Double battante', 'Coulissante premium'],
  },
  fenetres: {
    id: 'fenetres',
    name: 'Fenêtre Coulissante',
    basePricePerSqm: 85000,
    minWidth: 60,
    maxWidth: 350,
    minHeight: 60,
    maxHeight: 220,
    defaultWidth: 120,
    defaultHeight: 120,
    options: ['Coulissante 2 vantaux', 'Coulissante 3 vantaux', 'Fixe panoramique'],
  },
  vitrines: {
    id: 'vitrines',
    name: 'Vitrine de Magasin',
    basePricePerSqm: 140000,
    minWidth: 150,
    maxWidth: 600,
    minHeight: 180,
    maxHeight: 350,
    defaultWidth: 300,
    defaultHeight: 250,
    options: ['Vitrine simple', 'Double avec porte centrale', 'Grande vitrine d’angle'],
  },
  'garde-corps': {
    id: 'garde-corps',
    name: 'Garde-Corps / Balustrade',
    basePricePerSqm: 95000, // Per linear meter rather than sqm
    minWidth: 100, // represent linear cm here
    maxWidth: 3000,
    minHeight: 90,
    maxHeight: 120,
    defaultWidth: 400, // 4 meters
    defaultHeight: 100, // 1 meter high
    options: ['Droit standard', 'D’angle moderne', 'Montants renforcés'],
  },
};

const GLASS_OPTIONS = [
  { id: 'simple', name: 'Verre Simple 6mm (Standard)', multiplier: 1.0 },
  { id: 'double', name: 'Double Vitrage Isolant', multiplier: 1.45 },
  { id: 'feuillete', name: 'Verre Feuilleté de Sécurité', multiplier: 1.3 },
  { id: 'sable', name: 'Verre Sablé / Opaque', multiplier: 1.15 },
];

const COLORS = [
  { id: 'anthracite', name: 'Gris Anthracite (Satiné)', code: '#2F3538' },
  { id: 'noir', name: 'Noir Mat (Sable)', code: '#171717' },
  { id: 'bronze', name: 'Bronze Premium', code: '#4A3B32' },
  { id: 'blanc', name: 'Blanc Classique', code: '#F5F5F7' },
];

export default function Configurator() {
  const [selectedProduct, setSelectedProduct] = useState<string>('portes');
  const [selectedModel, setSelectedModel] = useState<string>('Battante simple');
  const [width, setWidth] = useState<number>(90);
  const [height, setHeight] = useState<number>(210);
  const [selectedGlass, setSelectedGlass] = useState<string>('simple');
  const [selectedColor, setSelectedColor] = useState<string>('anthracite');
  const [estimatedBudget, setEstimatedBudget] = useState<{ min: number; max: number }>({ min: 0, max: 0 });

  const preset = PRODUCT_PRESETS[selectedProduct];

  // Adjust model, height, and width when preset changes
  useEffect(() => {
    const p = PRODUCT_PRESETS[selectedProduct];
    setSelectedModel(p.options[0]);
    setWidth(p.defaultWidth);
    setHeight(p.defaultHeight);
  }, [selectedProduct]);

  // Recalculate cost
  useEffect(() => {
    const p = PRODUCT_PRESETS[selectedProduct];
    const glassObj = GLASS_OPTIONS.find((g) => g.id === selectedGlass) || GLASS_OPTIONS[0];
    
    let area = 0;
    let baseCost = 0;

    if (selectedProduct === 'garde-corps') {
      // Linear calculation (width is in cm, represent linear meters)
      const linearMeters = width / 100;
      baseCost = linearMeters * p.basePricePerSqm;
    } else {
      // Area calculation
      area = (width / 100) * (height / 100);
      baseCost = area * p.basePricePerSqm;
    }

    // Apply modifiers
    let finalCost = baseCost * glassObj.multiplier;

    // Apply model complexity modifiers
    const modelIndex = p.options.indexOf(selectedModel);
    if (modelIndex === 1) finalCost *= 1.15; // double/complex options
    if (modelIndex === 2) finalCost *= 1.25;

    // Color premium
    if (selectedColor === 'bronze') finalCost *= 1.08;
    if (selectedColor === 'anthracite') finalCost *= 1.04;

    // Installation and structural hardware base addition
    finalCost += 45000;

    // Set budget range (rounded to closest 5000 FCFA)
    const minVal = Math.round((finalCost * 0.93) / 5000) * 5000;
    const maxVal = Math.round((finalCost * 1.07) / 5000) * 5000;

    setEstimatedBudget({ min: minVal, max: maxVal });
  }, [selectedProduct, selectedModel, width, height, selectedGlass, selectedColor]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 })
      .format(val)
      .replace('XOF', 'FCFA');
  };

  const getWhatsAppLink = () => {
    const pName = PRODUCT_PRESETS[selectedProduct].name;
    const glassName = GLASS_OPTIONS.find((g) => g.id === selectedGlass)?.name;
    const colorName = COLORS.find((c) => c.id === selectedColor)?.name;
    const sizeStr = selectedProduct === 'garde-corps' 
      ? `Longueur : ${width / 100} mètres (Hauteur: ${height}cm)`
      : `Largeur : ${width}cm x Hauteur : ${height}cm`;

    const message = `Bonjour Dicko Aluminium ! J’ai configuré mon projet sur votre site internet :
• Produit : ${pName} (${selectedModel})
• Dimensions : ${sizeStr}
• Vitrage : ${glassName}
• Finition cadre : ${colorName}
• Budget indicatif : ${formatCurrency(estimatedBudget.min)} - ${formatCurrency(estimatedBudget.max)}

Je souhaite obtenir un devis final gratuit et convenir d'une visite pour la prise de mesures. Merci !`;

    return `https://wa.me/221775550000?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="configurator" className="py-24 bg-surface border-t border-metal-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold text-sand-500 uppercase tracking-widest block mb-3">
            Outil Interactif
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-900 tracking-tight mb-4">
            Simulateur de budget sur mesure
          </h2>
          <p className="font-sans text-base text-ink/75 leading-relaxed max-w-xl mx-auto">
            Configurez votre ouvrage selon vos dimensions et vos préférences pour obtenir immédiatement une estimation réaliste du budget.
          </p>
        </div>

        {/* Dynamic Widget Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white border border-metal-200/40 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl">
          
          {/* LEFT: Controls (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            
            {/* Step 1: Select Product Category */}
            <div>
              <label className="block text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">
                1. Type d’ouvrage
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.values(PRODUCT_PRESETS).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProduct(p.id)}
                    className={`p-3.5 rounded-xl border text-center font-sans text-sm font-bold transition-all duration-200 cursor-pointer ${
                      selectedProduct === p.id
                        ? 'bg-brand-900 border-brand-900 text-white shadow-md shadow-brand-900/10'
                        : 'border-metal-200 text-ink/80 hover:bg-surface hover:text-brand-900'
                    }`}
                  >
                    {p.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Model / Configuration */}
            <div>
              <label className="block text-sm font-bold text-brand-900 uppercase tracking-wider mb-4">
                2. Modèle de structure
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {preset.options.map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedModel(m)}
                    className={`p-3.5 rounded-xl border text-left font-sans text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-between cursor-pointer ${
                      selectedModel === m
                        ? 'bg-sand-500/10 border-sand-500 text-brand-900 font-bold'
                        : 'border-metal-200 text-ink/70 hover:bg-surface hover:text-brand-900'
                    }`}
                  >
                    <span>{m}</span>
                    {selectedModel === m && <span className="w-2 h-2 rounded-full bg-sand-500"></span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Dimensions Sliders */}
            <div className="space-y-6 bg-surface p-6 rounded-2xl border border-metal-200/40">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-bold text-brand-900 uppercase tracking-wider">
                  3. Dimensions exactes
                </label>
                <div className="flex items-center space-x-1.5 text-xs text-brand-700 font-bold">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Mesures indicatives</span>
                </div>
              </div>

              {/* Width Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-medium text-ink/80">
                  <span>{selectedProduct === 'garde-corps' ? 'Longueur totale' : 'Largeur (L)'}</span>
                  <span className="font-mono bg-white px-2.5 py-1 rounded-md border border-metal-200 text-brand-900 font-bold">
                    {selectedProduct === 'garde-corps' ? `${(width / 100).toFixed(2)} m` : `${width} cm`}
                  </span>
                </div>
                <input
                  type="range"
                  min={preset.minWidth}
                  max={preset.maxWidth}
                  value={width}
                  onChange={(e) => setWidth(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-metal-200 rounded-lg appearance-none cursor-pointer accent-brand-900"
                />
                <div className="flex justify-between text-[11px] text-ink/50 font-medium">
                  <span>Min: {selectedProduct === 'garde-corps' ? `${preset.minWidth / 100}m` : `${preset.minWidth}cm`}</span>
                  <span>Max: {selectedProduct === 'garde-corps' ? `${preset.maxWidth / 100}m` : `${preset.maxWidth}cm`}</span>
                </div>
              </div>

              {/* Height Slider (Hidden or locked for railings if only height is fixed) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-medium text-ink/80">
                  <span>Hauteur de la structure (H)</span>
                  <span className="font-mono bg-white px-2.5 py-1 rounded-md border border-metal-200 text-brand-900 font-bold">
                    {height} cm
                  </span>
                </div>
                <input
                  type="range"
                  min={preset.minHeight}
                  max={preset.maxHeight}
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-metal-200 rounded-lg appearance-none cursor-pointer accent-brand-900"
                  disabled={selectedProduct === 'garde-corps'} // railings have fixed standard height range
                />
                <div className="flex justify-between text-[11px] text-ink/50 font-medium">
                  <span>Min: {preset.minHeight}cm</span>
                  <span>Max: {preset.maxHeight}cm</span>
                </div>
              </div>
            </div>

            {/* Step 4: Glass & Finish Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Glass Dropdown */}
              <div>
                <label className="block text-sm font-bold text-brand-900 uppercase tracking-wider mb-3">
                  4. Option de Vitrage
                </label>
                <select
                  value={selectedGlass}
                  onChange={(e) => setSelectedGlass(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-metal-200 bg-white font-sans text-sm text-ink/80 focus:outline-none focus:border-sand-500 focus:ring-1 focus:ring-sand-500 cursor-pointer"
                >
                  {GLASS_OPTIONS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Circles */}
              <div>
                <label className="block text-sm font-bold text-brand-900 uppercase tracking-wider mb-3">
                  5. Coloris Aluminium
                </label>
                <div className="flex items-center space-x-3.5 h-[50px]">
                  {COLORS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedColor(c.id)}
                      className={`w-9 h-9 rounded-full border-2 relative transition-all duration-200 ${
                        selectedColor === c.id
                          ? 'border-sand-500 scale-110 shadow-md'
                          : 'border-metal-200 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.code }}
                      title={c.name}
                    >
                      {selectedColor === c.id && (
                        <span className="absolute inset-1 border border-white rounded-full"></span>
                      )}
                    </button>
                  ))}
                  <span className="text-xs font-semibold text-ink/65 pl-2">
                    {COLORS.find((c) => c.id === selectedColor)?.name.split(' ')[0]}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: Cost Indicator & WhatsApp Submit (5 Cols) */}
          <div className="lg:col-span-5 bg-brand-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/5 shadow-2xl relative overflow-hidden">
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-sand-500/5 rounded-full blur-2xl pointer-events-none"></div>

            {/* Config summary card */}
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-sand-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-sand-500">
                  Estimation en temps réel
                </span>
              </div>

              <h3 className="font-display font-extrabold text-2xl tracking-tight text-white border-b border-white/10 pb-4">
                Résumé du projet
              </h3>

              <div className="space-y-4 text-sm font-sans text-metal-500">
                <div className="flex justify-between">
                  <span>Catégorie :</span>
                  <span className="text-white font-bold">{PRODUCT_PRESETS[selectedProduct].name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Modèle :</span>
                  <span className="text-white font-semibold">{selectedModel}</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimensions :</span>
                  <span className="text-white font-mono font-bold">
                    {selectedProduct === 'garde-corps' 
                      ? `${width / 100}m de long (${height}cm h)`
                      : `${width}cm x ${height}cm`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Vitrage :</span>
                  <span className="text-white font-medium text-right max-w-[180px] truncate" title={GLASS_OPTIONS.find((g) => g.id === selectedGlass)?.name}>
                    {GLASS_OPTIONS.find((g) => g.id === selectedGlass)?.name.split(' ')[0]}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Finition :</span>
                  <span className="text-white font-medium">
                    {COLORS.find((c) => c.id === selectedColor)?.name}
                  </span>
                </div>
              </div>
            </div>

            {/* Budget Showcase */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <span className="text-xs uppercase tracking-wider text-metal-500 font-bold block mb-2">
                Budget estimatif indicatif :
              </span>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl text-center">
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-sand-500 block leading-tight">
                  {formatCurrency(estimatedBudget.min)}
                </span>
                <span className="text-xs text-metal-500 font-medium block my-1">à</span>
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-sand-500 block leading-tight">
                  {formatCurrency(estimatedBudget.max)}
                </span>
              </div>
              
              <p className="text-[10px] text-metal-500 mt-3 font-sans leading-relaxed text-center">
                *Comprend la fabrication, la quincaillerie de pose et l’installation à Kolda. Hors taxes et déplacement éloigné.
              </p>
            </div>

            {/* CTA action */}
            <div className="mt-8">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-sand-500 hover:bg-sand-500/90 text-brand-950 font-sans font-bold py-4 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-sand-500/10 hover:-translate-y-0.5 flex items-center justify-center space-x-3 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 shrink-0" />
                <span>Envoyer ce projet sur WhatsApp</span>
              </a>
              <span className="text-[11px] text-metal-500 block text-center mt-3 font-sans font-medium">
                Prise de cotes offerte pour confirmer le devis final.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
