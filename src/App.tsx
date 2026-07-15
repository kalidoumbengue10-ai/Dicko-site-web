/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import Introduction from './components/Introduction';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Configurator from './components/Configurator';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import AboutWorkshop from './components/AboutWorkshop';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-surface">
      {/* Navigation Header */}
      <Header />

      {/* Hero Showcase with backdrop background and key CTAs */}
      <Hero />

      {/* Floating Trust Indicators Banner */}
      <TrustBanner />

      {/* Warm Philosophy Introduction Section */}
      <Introduction />

      {/* Showcase list of Core Specialties */}
      <Services />

      {/* Draggable Before / After Transformation Slider */}
      <BeforeAfter />

      {/* Interactive CFA cost simulator & project designer */}
      <Configurator />

      {/* Recent works showcase grid & dynamic modal zoom */}
      <Portfolio />

      {/* Linear Step progression (How it works) */}
      <Process />

      {/* Kolda local Workshop presence & stats highlights */}
      <AboutWorkshop />

      {/* Verified local customer ratings and quotes */}
      <Testimonials />

      {/* Frequently Asked Questions accordions */}
      <FAQ />

      {/* Multi-step Quote application with file upload simulation */}
      <QuoteForm />

      {/* Structured Footer with hours, contact info, top scrolls */}
      <Footer />
    </div>
  );
}
