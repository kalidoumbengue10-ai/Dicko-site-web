import { useState } from 'react';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import { FAQS_DATA } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq1'); // First one open by default

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-white border-t border-metal-200/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-extrabold text-sand-500 uppercase tracking-widest block mb-3">
            Des Réponses Claires
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-900 tracking-tight mb-4">
            Questions fréquemment posées
          </h2>
          <p className="font-sans text-base text-ink/70 leading-relaxed max-w-xl mx-auto">
            Vous avez des questions sur la fabrication de vos ouvertures ? Retrouvez toutes les informations pratiques ici.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4" id="faq-accordion">
          {FAQS_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? 'bg-surface border-metal-200 shadow-sm'
                    : 'bg-white border-metal-200/60 hover:border-metal-200'
                }`}
              >
                {/* Accordion Toggle Header */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-display font-bold text-base sm:text-lg text-brand-900 transition-colors focus:outline-none focus:text-sand-500 cursor-pointer"
                  id={`faq-trigger-${faq.id}`}
                >
                  <span>{faq.question}</span>
                  <span className={`p-1 bg-white border border-metal-200 rounded-lg shrink-0 ml-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-4 h-4 text-brand-900" />
                  </span>
                </button>

                {/* Accordion Content Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[500px] border-t border-metal-200/40 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                  id={`faq-content-${faq.id}`}
                  role="region"
                >
                  <div className="p-5 sm:p-6 font-sans text-sm sm:text-base text-ink/75 leading-relaxed bg-white">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Bottom Call to Action */}
        <div className="mt-16 text-center bg-surface border border-metal-200/40 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto space-y-4">
          <h4 className="font-display font-bold text-base sm:text-lg text-brand-900">
            Vous n’avez pas trouvé la réponse à votre question ?
          </h4>
          <p className="font-sans text-xs sm:text-sm text-ink/70">
            Notre équipe se fera un plaisir d’étudier votre demande spécifique directement sur WhatsApp.
          </p>
          <div>
            <a
              href="https://wa.me/221775550000?text=Bonjour%20Dicko%20Aluminium,%20j'ai%20une%20question%20compl%C3%A9mentaire%20sur%20la%20pose."
              target="_blank"
              rel="noreferrer"
              className="inline-flex bg-brand-900 hover:bg-brand-950 text-white font-sans font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              Poser ma question par WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
