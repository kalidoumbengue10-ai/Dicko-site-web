import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, Phone, Search } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Calculateur', href: '#configurator' },
    { label: 'Galerie', href: '#portfolio' },
    { label: 'Notre Méthode', href: '#method' },
    { label: 'Atelier', href: '#about' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-brand-950/80 backdrop-blur-md border-b border-white/5'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section - Match reference's simple aesthetic */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="flex items-center space-x-2 group"
            id="header-logo-link"
          >
            <div className="w-9 h-9 rounded-full bg-sand-500 flex items-center justify-center font-display font-black text-brand-950 text-sm">
              D
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-white tracking-wide text-md leading-none uppercase">
                Dicko
              </span>
              <span className="font-sans font-bold text-sand-500 tracking-widest text-[10px] leading-none uppercase">
                Aluminium
              </span>
            </div>
          </a>

          {/* Desktop Navigation - Glassmorphic Pill matching reference exactly */}
          <nav className="hidden lg:flex items-center bg-brand-900/60 backdrop-blur-md border border-white/10 rounded-full py-1.5 pl-6 pr-2 space-x-5 shadow-inner" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans font-medium text-xs text-metal-200 hover:text-white transition-colors duration-200 py-1 px-2.5 rounded-full hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            {/* Round Search Button in Nav Pill */}
            <button 
              onClick={() => {
                const element = document.querySelector('#portfolio');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              aria-label="Rechercher"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </nav>

          {/* Right Action Button - Rounded white/gold pill with mini avatar layout */}
          <div className="hidden sm:flex items-center space-x-4" id="desktop-ctas">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="bg-white hover:bg-sand-500 hover:text-brand-950 text-brand-950 px-5 py-2 rounded-full font-sans font-bold text-xs transition-all duration-300 shadow-md flex items-center space-x-2"
            >
              <span>Devis Gratuit</span>
              <div className="w-5 h-5 rounded-full bg-brand-950 flex items-center justify-center text-white text-[9px] font-bold">
                →
              </div>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center space-x-3" id="mobile-controls">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-metal-200 hover:text-white p-2 focus:outline-none"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-[64px] bg-brand-950/95 backdrop-blur-lg z-40 transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full px-6 py-8 space-y-6">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-display text-xl font-semibold text-metal-200 hover:text-sand-500 border-b border-white/5 pb-3"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col space-y-4 pt-6">
            <a
              href="tel:+221775550000"
              className="flex items-center space-x-3 text-lg font-medium text-metal-200 bg-white/5 p-4 rounded-xl"
            >
              <Phone className="w-5 h-5 text-sand-500" />
              <span>+221 77 555 00 00</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="bg-sand-500 text-brand-950 text-center py-4 rounded-xl font-display font-bold text-lg shadow-md"
            >
              Recevoir mon devis
            </a>
          </div>
          
          <div className="text-center text-xs text-metal-500 pt-8">
            Kolda, Sénégal · Menuiserie Aluminium & Vitrerie
          </div>
        </div>
      </div>
    </header>
  );
}
