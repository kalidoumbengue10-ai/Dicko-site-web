import { useState } from 'react';
import { X, MapPin, ZoomIn, Calendar, Maximize2, MessageSquare } from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('tous');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'tous', label: 'Tous les projets' },
    { id: 'portes', label: 'Portes' },
    { id: 'fenetres', label: 'Fenêtres' },
    { id: 'vitrines', label: 'Vitrines Magasins' },
    { id: 'garde-corps', label: 'Garde-Corps' },
  ];

  const filteredProjects = activeCategory === 'tous'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  const handleWhatsAppInquiry = (project: Project) => {
    const text = `Bonjour Dicko Aluminium ! J'ai vu votre réalisation de "${project.title}" à ${project.location} sur votre site web. J'aimerais faire une installation similaire. Pouvez-vous m'en dire plus ?`;
    window.open(`https://wa.me/221775550000?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="portfolio" className="py-24 bg-white border-t border-metal-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-sm font-extrabold text-sand-500 uppercase tracking-widest block mb-3">
              Galerie de Projets
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-900 tracking-tight">
              Nos réalisations récentes à Kolda
            </h2>
          </div>
          <p className="font-sans text-base text-ink/70 max-w-md mt-4 md:mt-0 leading-relaxed">
            Découvrez en images la propreté de nos finitions et la rigueur de nos assemblages d’aluminium et de verre.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-wrap items-center justify-start gap-2 mb-10 pb-2 border-b border-metal-200/40">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-brand-900 text-white shadow-md'
                  : 'bg-surface text-ink/75 hover:bg-metal-200/50 hover:text-brand-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative h-[320px] sm:h-[380px] rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-metal-200/30 cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* Dark Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Action Zoom Indicator */}
              <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/10 p-2.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Content Panel */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-sand-500 mb-2 block">
                  {project.category.replace('-', ' ')}
                </span>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2 leading-snug group-hover:text-sand-500 transition-colors duration-200">
                  {project.title}
                </h3>
                
                <div className="flex items-center space-x-4 mt-2 text-xs text-metal-500 font-medium border-t border-white/10 pt-4">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-sand-500 shrink-0" />
                    <span>{project.location}</span>
                  </span>
                  {project.dimensions && (
                    <span className="flex items-center space-x-1">
                      <Maximize2 className="w-3.5 h-3.5 text-sand-500 shrink-0" />
                      <span>{project.dimensions}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for detail preview */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-brand-950/85 backdrop-blur-sm cursor-pointer"
              onClick={() => setSelectedProject(null)}
            ></div>

            {/* Modal Body */}
            <div className="relative bg-white text-ink w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 bg-brand-950 text-white p-2 rounded-full border border-white/15 hover:bg-sand-500 hover:text-brand-950 transition-colors cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Frame */}
              <div className="relative w-full md:w-1/2 h-[220px] sm:h-[300px] md:h-auto bg-brand-950">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Metadata details */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-6">
                  {/* Category */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-sand-500">
                      Projet de type : {selectedProject.category}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-brand-900 mt-1 leading-snug">
                      {selectedProject.title}
                    </h3>
                  </div>

                  {/* Badges row */}
                  <div className="grid grid-cols-2 gap-4 border-y border-metal-200/50 py-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-sand-500 shrink-0" />
                      <div className="text-xs">
                        <span className="block font-bold text-brand-900">Localisation</span>
                        <span className="text-ink/75">{selectedProject.location}</span>
                      </div>
                    </div>
                    {selectedProject.dimensions && (
                      <div className="flex items-center space-x-2">
                        <Maximize2 className="w-4 h-4 text-sand-500 shrink-0" />
                        <div className="text-xs">
                          <span className="block font-bold text-brand-900">Dimensions</span>
                          <span className="text-ink/75">{selectedProject.dimensions}</span>
                        </div>
                      </div>
                    )}
                    {selectedProject.year && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-sand-500 shrink-0" />
                        <div className="text-xs">
                          <span className="block font-bold text-brand-900">Date de pose</span>
                          <span className="text-ink/75">Année {selectedProject.year}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-900 mb-2">Contexte & Finitions</h4>
                    <p className="font-sans text-sm sm:text-base text-ink/80 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>
                </div>

                {/* Modal CTA */}
                <div className="mt-8 pt-4 border-t border-metal-200/40">
                  <button
                    onClick={() => handleWhatsAppInquiry(selectedProject)}
                    className="w-full bg-brand-900 hover:bg-brand-950 text-white font-sans font-bold py-3 px-6 rounded-full transition-all duration-200 flex items-center justify-center space-x-2.5 cursor-pointer shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Demander un projet identique</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
