import React, { useState, useRef } from 'react';
import { Upload, CheckCircle2, AlertTriangle, ArrowRight, ArrowLeft, Loader2, MessageSquare, Phone, Hammer } from 'lucide-react';

export default function QuoteForm() {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    location: 'Kolda Centre',
    productType: 'portes',
    description: '',
    dimensions: '',
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setFormError('Seuls les fichiers images (JPEG, PNG) sont acceptés pour évaluer le chantier.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFormError('Le fichier est trop volumineux. La taille maximale est de 5 Mo.');
      return;
    }

    setFormError(null);
    setUploadedFile(file);
    const url = URL.createObjectURL(file);
    setFilePreviewUrl(url);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.fullName.trim() || !formData.phone.trim()) {
        setFormError('Veuillez renseigner votre nom complet et votre numéro de téléphone.');
        return;
      }
    }
    setFormError(null);
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setFormError(null);
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);

    // Simulate database saving / API routing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  const getWhatsAppSubmitLink = () => {
    const message = `Bonjour Dicko Aluminium ! Je viens de soumettre ma demande de devis sur votre site :
• Nom : ${formData.fullName}
• Téléphone : ${formData.phone}
• Quartier : ${formData.location}
• Type de projet : ${formData.productType}
• Dimensions approximatives : ${formData.dimensions || 'Non spécifié'}
• Description : ${formData.description || 'Non spécifié'}
${uploadedFile ? '• Photo : Pièce jointe transmise' : ''}

Merci de m'indiquer la prochaine étape !`;

    return `https://wa.me/221775550000?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="contact" className="relative py-24 bg-brand-950 text-white overflow-hidden">
      
      {/* Background with macro visual image (Matches "Join Us" baseball glove scale background) */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_artisan_1784138405794.jpg"
          alt="Artisanat aluminium"
          className="w-full h-full object-cover object-center opacity-25 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/90 to-brand-950/40"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Label Header */}
        <div className="flex items-center space-x-3 mb-12">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-[10px] font-bold uppercase">
            04
          </div>
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-metal-300">Devis instantané</span>
        </div>

        {/* Floating Centered White Curved Container (Replica of baseball Reference's Join Us white card) */}
        <div className="bg-white text-brand-950 rounded-[3rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden max-w-4xl mx-auto">
          
          {/* Overlapping small secondary floating image at the bottom-right (Exact match to reference) */}
          <div className="absolute bottom-4 right-4 w-20 h-20 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-lg rotate-3 z-20 hidden md:block">
            <img 
              src="/src/assets/images/garde_corps_1784138467976.jpg" 
              alt="Ouvrage fini" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-10 max-w-3xl">
            {/* Title with Inline Yellow Badge */}
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-950 tracking-tight leading-tight mb-4">
              Rejoignez l'excellence aujourd'hui et commencez{' '}
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-sand-500 text-brand-950 text-base sm:text-xl font-extrabold mx-1 transform -translate-y-0.5">
                <span>&</span>
              </span>{' '}
              votre projet vers le parfait sur mesure !
            </h2>
            
            <p className="font-sans text-xs sm:text-sm text-metal-500 leading-relaxed mb-8 max-w-xl">
              Soumettez votre projet en 3 étapes rapides pour obtenir un chiffrage précis de notre atelier basé à Kolda.
            </p>

            {/* Inner Interactive Form Layout */}
            <div className="border-t border-metal-100 pt-8">
              
              {/* Progress Bar */}
              {!isSubmitted && (
                <div className="bg-metal-50 h-1.5 w-full rounded-full overflow-hidden mb-6">
                  <div
                    className="bg-brand-950 h-full transition-all duration-300"
                    style={{ width: `${(step / 3) * 100}%` }}
                  ></div>
                </div>
              )}

              {/* Form Core */}
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Error Warning */}
                  {formError && (
                    <div className="flex items-start space-x-3 bg-red-50 border border-red-200 p-4 rounded-xl text-red-700 text-sm">
                      <AlertTriangle className="w-5 h-5 shrink-0 text-red-500" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* STEP 1: Personal info */}
                  {step === 1 && (
                    <div className="space-y-4 animate-fade-in">
                      <h3 className="font-display font-bold text-lg text-brand-950">1. Vos coordonnées</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label htmlFor="fullName" className="block text-[10px] font-bold text-metal-500 uppercase tracking-wider">
                            Nom complet *
                          </label>
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="Ex: Babacar Ndiaye"
                            className="w-full p-3 rounded-xl border border-metal-200 bg-metal-50 text-brand-950 focus:outline-none focus:border-brand-950 focus:bg-white text-xs"
                          />
                        </div>

                        <div className="space-y-1">
                          <label htmlFor="phone" className="block text-[10px] font-bold text-metal-500 uppercase tracking-wider">
                            Téléphone / WhatsApp *
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="Ex: +221 77 555 00 00"
                            className="w-full p-3 rounded-xl border border-metal-200 bg-metal-50 text-brand-950 focus:outline-none focus:border-brand-950 focus:bg-white text-xs"
                          />
                        </div>

                        <div className="space-y-1 sm:col-span-2">
                          <label htmlFor="location" className="block text-[10px] font-bold text-metal-500 uppercase tracking-wider">
                            Quartier ou Ville à Kolda *
                          </label>
                          <input
                            type="text"
                            id="location"
                            name="location"
                            required
                            value={formData.location}
                            onChange={handleInputChange}
                            placeholder="Ex: Quartier Sikilo, Kolda"
                            className="w-full p-3 rounded-xl border border-metal-200 bg-metal-50 text-brand-950 focus:outline-none focus:border-brand-950 focus:bg-white text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Project Info */}
                  {step === 2 && (
                    <div className="space-y-4 animate-fade-in">
                      <h3 className="font-display font-bold text-lg text-brand-950">2. Détails de l'ouvrage</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label htmlFor="productType" className="block text-[10px] font-bold text-metal-500 uppercase tracking-wider">
                            Type de menuiserie
                          </label>
                          <select
                            id="productType"
                            name="productType"
                            value={formData.productType}
                            onChange={handleInputChange}
                            className="w-full p-3 rounded-xl border border-metal-200 bg-metal-50 text-brand-950 focus:outline-none focus:border-brand-950 focus:bg-white text-xs"
                          >
                            <option value="portes">Porte en Aluminium</option>
                            <option value="fenetres">Fenêtre Coulissante</option>
                            <option value="vitrines">Vitrine de Magasin</option>
                            <option value="garde-corps">Garde-Corps / Balustrade</option>
                            <option value="autre">Autre ouvrage sur mesure</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label htmlFor="dimensions" className="block text-[10px] font-bold text-metal-500 uppercase tracking-wider">
                            Dimensions approximatives (si connues)
                          </label>
                          <input
                            type="text"
                            id="dimensions"
                            name="dimensions"
                            value={formData.dimensions}
                            onChange={handleInputChange}
                            placeholder="Ex: L 150cm x H 210cm"
                            className="w-full p-3 rounded-xl border border-metal-200 bg-metal-50 text-brand-950 focus:outline-none focus:border-brand-950 focus:bg-white text-xs"
                          />
                        </div>

                        <div className="space-y-1 sm:col-span-2">
                          <label htmlFor="description" className="block text-[10px] font-bold text-metal-500 uppercase tracking-wider">
                            Description du besoin *
                          </label>
                          <textarea
                            id="description"
                            name="description"
                            required
                            rows={3}
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Ex: Je souhaite poser une vitrine avec verre sécurisé et cadre noir laqué..."
                            className="w-full p-3 rounded-xl border border-metal-200 bg-metal-50 text-brand-950 focus:outline-none focus:border-brand-950 focus:bg-white text-xs resize-none"
                          ></textarea>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: File Upload */}
                  {step === 3 && (
                    <div className="space-y-4 animate-fade-in">
                      <h3 className="font-display font-bold text-lg text-brand-950">3. Joindre une photo / plan</h3>
                      
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2 ${
                          dragActive
                            ? 'border-brand-950 bg-metal-50'
                            : 'border-metal-200 hover:border-brand-950/60 bg-metal-50'
                        }`}
                      >
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                        />

                        {filePreviewUrl ? (
                          <div className="flex flex-col items-center space-y-2">
                            <img
                              src={filePreviewUrl}
                              alt="Prévisualisation"
                              className="h-20 w-20 object-cover rounded-xl border"
                            />
                            <span className="text-xs font-bold text-brand-950">
                              {uploadedFile?.name}
                            </span>
                          </div>
                        ) : (
                          <>
                            <div className="p-3 bg-white rounded-full text-metal-600 shadow-sm border border-metal-100">
                              <Upload className="w-5 h-5" />
                            </div>
                            <div>
                              <span className="block text-xs font-bold text-brand-950">
                                Déposez une photo ici
                              </span>
                              <span className="block text-[10px] text-metal-400 mt-0.5">
                                ou cliquez pour parcourir (Max 5 Mo)
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Form Navigation Controls */}
                  <div className="flex justify-between items-center pt-6 border-t border-metal-100">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="flex items-center space-x-1.5 text-xs font-bold text-brand-950 hover:text-sand-600 transition-colors py-2 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Retour</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="bg-brand-950 hover:bg-sand-500 hover:text-brand-950 text-white font-sans font-bold py-2.5 px-5 rounded-full text-xs transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
                      >
                        <span>Continuer</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-sand-500 hover:bg-brand-950 hover:text-white text-brand-950 font-sans font-black py-2.5 px-6 rounded-full text-xs transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                            <span>Calcul en cours...</span>
                          </>
                        ) : (
                          <>
                            <span>Demander mon devis</span>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                </form>
              ) : (
                /* SUCCESS PANEL */
                <div className="py-6 text-center flex flex-col items-center justify-center space-y-4 animate-fade-in">
                  <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-600 rounded-full shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display font-extrabold text-2xl text-brand-950 leading-tight">
                      Devis en cours d'analyse !
                    </h3>
                    <p className="font-sans text-xs text-metal-500 max-w-sm mx-auto leading-relaxed">
                      Merci {formData.fullName}. Votre dossier a été créé avec succès. Notre équipe à Kolda va étudier vos mesures d'aluminium.
                    </p>
                  </div>

                  {/* Actions summary list */}
                  <div className="bg-metal-50 border border-metal-100 rounded-xl p-4 w-full max-w-sm text-left text-xs font-sans text-metal-600 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="font-bold text-brand-950">Type de projet :</span>
                      <span>{formData.productType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-brand-950">Localisation :</span>
                      <span>{formData.location}</span>
                    </div>
                  </div>

                  {/* WhatsApp follow-up CTA */}
                  <div className="w-full max-w-sm space-y-2 pt-4">
                    <a
                      href={getWhatsAppSubmitLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-sand-500 hover:bg-brand-950 hover:text-white text-brand-950 font-sans font-bold py-3 px-4 rounded-full transition-all duration-300 shadow-md flex items-center justify-center space-x-2 cursor-pointer text-xs"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>Envoyer sur WhatsApp pour suivi direct</span>
                    </a>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
