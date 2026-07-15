import React from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  // Let's take two primary testimonials to match the exact visual count in the reference image
  const displayedTestimonials = TESTIMONIALS_DATA.slice(0, 2);

  // Avatar photos for realistic look
  const avatars = [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split Layout: Left Column for Headers and controls, Right for custom tall Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Matching "From Our Baseball Community" Left Panel) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Label Circle Badge */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-brand-950 flex items-center justify-center text-white text-[10px] font-bold uppercase">
                03
              </div>
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-metal-500">Communauté</span>
            </div>

            {/* Small Thumbnail Collage (Matching reference's top-left image widget) */}
            <div className="w-20 h-20 rounded-2xl overflow-hidden border border-metal-100 bg-brand-950 shadow-sm">
              <img 
                src="/src/assets/images/vitrine_magasin_1784138449224.jpg" 
                alt="Mini vitrine" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-950 tracking-tight leading-tight">
              Paroles de Notre Communauté Locale
            </h2>

            {/* Pagination Controls at Bottom-Left */}
            <div className="flex space-x-2 pt-4">
              <button className="w-8 h-8 rounded-full border border-metal-200 hover:bg-brand-950 hover:text-white flex items-center justify-center text-brand-950 transition-colors cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full bg-brand-950 hover:bg-sand-500 text-white hover:text-brand-950 flex items-center justify-center transition-colors cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Column: Tall rounded testimonial cards (Matches the reference right panel exactly) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayedTestimonials.map((testimonial, idx) => (
              <div
                key={testimonial.id}
                className="bg-metal-50 border border-metal-100/50 rounded-[2.5rem] p-8 flex flex-col justify-between h-[420px] shadow-sm relative hover:shadow-md transition-shadow"
                id={`testimonial-${testimonial.id}`}
              >
                
                {/* Custom Quote symbol on the top-left */}
                <div>
                  <div className="text-sand-500 mb-6">
                    <Quote className="w-10 h-10 fill-sand-500/20" />
                  </div>

                  {/* Main quote text */}
                  <p className="font-display font-medium text-lg sm:text-xl text-brand-950 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>

                {/* Author profile block on the bottom (With avatar on the RIGHT as shown in reference) */}
                <div className="flex items-center justify-between border-t border-metal-200/40 pt-6 mt-4">
                  <div>
                    <h4 className="font-display font-bold text-brand-950 text-sm">
                      {testimonial.name}
                    </h4>
                    <p className="text-metal-500 text-xs mt-0.5">
                      {testimonial.role} · <span className="font-semibold text-sand-600">{testimonial.location}</span>
                    </p>
                  </div>

                  {/* Right-aligned Avatar Face (Matches reference layout) */}
                  <div className="w-11 h-11 rounded-full overflow-hidden border border-metal-200 shrink-0 shadow-sm">
                    <img 
                      src={avatars[idx] || avatars[0]} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
