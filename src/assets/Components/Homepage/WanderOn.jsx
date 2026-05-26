import React, { useState } from 'react';

const WhyWanderOn = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const features = [
    {
      title: "No Third Party Mess",
      description: "100 percent in-house operations for all trips! No third parties involved, hence no fishy claims!",
      svgIcon: (
        <svg className="w-20 h-20 text-[#006680]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="50" cy="28" r="7" />
          <path d="M40 46 C40 39, 60 39, 60 46" />
          <path d="M46 18 L54 18 M50 14 L50 18 M43 16 L45 19 M57 16 L55 19" strokeDasharray="1.5 1.5" />
          <path d="M50 52 L50 64 M46 60 L50 64 L54 60" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="26" cy="68" r="6" />
          <path d="M17 82 C17 76, 35 76, 35 82" />
          <path d="M22 60 L24 62 M30 60 L28 62" />
          <circle cx="74" cy="68" r="6" />
          <path d="M65 82 C65 76, 83 76, 83 82" />
          <path d="M70 60 L72 62 M78 60 L76 62" />
          <path d="M34 75 L41 75 L44 72 L47 78 L50 72 L53 78 L56 75 L66 75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: "Transparency & Security",
      description: "Real time monitoring of all trips by ground team! All routes and weather conditions are accurately updated!",
      svgIcon: (
        <svg className="w-20 h-20 text-[#006680]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="35" y="25" width="40" height="50" rx="4" />
          <line x1="42" y1="35" x2="68" y2="35" />
          <line x1="42" y1="45" x2="68" y2="45" />
          <line x1="42" y1="55" x2="60" y2="55" />
          <line x1="42" y1="65" x2="55" y2="65" />
          <circle cx="40" cy="55" r="14" fill="white" stroke="currentColor" strokeWidth="3" />
          <path d="M31 55 Q40 45 49 55 Q40 65 31 55 Z" strokeWidth="2" />
          <circle cx="40" cy="55" r="4" fill="currentColor" />
          <line x1="50" y1="65" x2="64" y2="79" strokeWidth="4" />
        </svg>
      )
    },
    {
      title: "Co-Travelers Filtering",
      description: "Multi-step filtering to bring only like-minded people together! That's our key to have fuss-free trips!",
      svgIcon: (
        <svg className="w-20 h-20 text-[#006680]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="35" cy="18" r="2" fill="currentColor" />
          <circle cx="50" cy="14" r="3" fill="currentColor" />
          <circle cx="68" cy="20" r="2" fill="currentColor" />
          <path d="M30 28 L34 28 M46 24 L54 24 M64 30 L70 30" />
          <path d="M25 35 L44 58 L44 80 L56 86 L56 58 L75 35 Z" strokeWidth="3" />
          <circle cx="72" cy="68" r="8" strokeWidth="2.5" />
          <path d="M72 56 L72 60 M72 76 L72 80 M60 72 L64 72 M76 72 L80 72 M64 64 L67 67 M77 77 L80 80 M64 80 L67 77 M77 67 L80 64" strokeWidth="2" />
        </svg>
      )
    },
    {
      title: "One Stop Hassle Free Experience",
      description: "Comfortable stays, trained drivers, hospitable staff and friendly trip leaders put together that one memorable trip for you!",
      svgIcon: (
        <svg className="w-20 h-20 text-[#006680]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M50 12 L55 15 L61 13 L64 18 L70 18 L71 24 L77 26 L76 32 L80 36 L77 41 L80 47 L75 50 L77 56 L71 58 L72 64 L66 65 L65 71 L59 71 L56 76 L50 74 L44 76 L41 71 L35 71 L34 65 L28 64 L29 58 L23 56 L25 50 L20 47 L23 41 L20 36 L24 32 L23 26 L29 24 L30 18 L36 18 L39 13 L45 15 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="50" cy="44" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M40 44 L47 51 L62 34" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 78 L68 78" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <text x="50" y="88" textAnchor="middle" className="font-black fill-[#006680] uppercase tracking-widest text-[9px]">Free</text>
          <text x="50" y="10" textAnchor="middle" className="font-black fill-[#006680] uppercase tracking-wider text-[10px]">HASSLE</text>
        </svg>
      )
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? features.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === features.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-white py-5 sm:py-20 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16">
        
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-800 mb-12 sm:mb-16">
          Why WanderOn?
        </h2>

        {/* ================================================= */}
        {/* 1. MOBILE SMARTPHONE VIEW: DYNAMIC CAROUSEL (< 640px) */}
        {/* ================================================= */}
        <div className="relative w-full max-w-[250px] mx-auto flex items-center justify-center sm:hidden">
          
          {/* Arrow Left */}
          <button 
            onClick={handlePrev}
            className="absolute -left-10 z-20 bg-cyan-500 hover:bg-slate-900 text-white w-9 h-9 rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-all duration-300"
          >
            <svg className="w-5 h-5 stroke-[3.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Slide Frame Card - Increased width, padding & min-height */}
          <div className="w-full bg-white rounded-[2rem] border-[1.5px] border-cyan-500/60 p-7 relative min-h-[420px] flex flex-col justify-between overflow-hidden shadow-sm">
            
            {/* Top Wavy Decor Curve Accent */}
            <div className="absolute top-0 right-0 w-40 h-40 opacity-30 pointer-events-none">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-cyan-400">
                <path d="M35 0 C 42 42, 70 32, 100 70" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </div>

            <div>
              <h3 className="text-2xl font-black text-[#0099b8] leading-tight tracking-tight max-w-[95%]">
                {features[currentIndex].title}
              </h3>
              <p className="text-slate-600 font-medium text-[14px] leading-relaxed mt-4 text-left">
                {features[currentIndex].description}
              </p>
            </div>

            {/* Graphic Base Panel */}
            <div className="relative w-full h-32 mt-4 flex items-center justify-center shrink-0">
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-cyan-50/70 rounded-full pointer-events-none z-0" />
              
              {/* Floating Shapes */}
              <div className="absolute top-1 left-4 w-3.5 h-3.5 bg-amber-400 rounded-full" />
              <div className="absolute bottom-5 right-12 w-2 h-2 bg-red-500 rounded-full" />
              <div className="absolute bottom-4 left-2 w-45 h-45 border-[1.5px] border-amber-400/90 rounded transform rotate-12" />

              <div className="z-10 transform translate-y-1 scale-110">
                {features[currentIndex].svgIcon}
              </div>
            </div>

          </div>

          {/* Arrow Right */}
          <button 
            onClick={handleNext}
            className="absolute -right-10 z-20 bg-cyan-500 hover:bg-slate-900 text-white w-9 h-9 rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-all duration-300"
          >
            <svg className="w-5 h-5 stroke-[3.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

        {/* Dynamic Dot Track Indicators for Mobile */}
        <div className="flex items-center justify-center gap-2 mt-6 sm:hidden">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`transition-all duration-300 h-2 rounded-full ${
                currentIndex === index ? "bg-[#0099b8] w-4" : "bg-gray-300 w-2"
              }`}
            />
          ))}
        </div>


        {/* ================================================= */}
        {/* 2. DESKTOP & TABLET CORES: FULL GRID SYSTEM (>= 640px) */}
        {/* ================================================= */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="relative border-[1.5px] border-cyan-500/20 rounded-[2rem] p-7 flex flex-col justify-between h-full bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden min-h-[420px]"
            >
              {/* Image Wave Line Sync Decor */}
              <div className="absolute top-0 right-0 opacity-40 pointer-events-none w-36 h-36">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-cyan-400">
                  <path d="M35 0 C 42 42, 70 32, 100 70" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </div>

              {/* Data Headers */}
              <div>
                <h3 className="text-2xl font-black text-[#0099b8] mb-4.5 leading-tight tracking-tight">
                  {item.title}
                </h3>
                <p className="text-slate-600 font-medium text-[13.5px] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Layout Alignment Graphic Vector Frame */}
              <div className="relative w-full h-28 mt-4 flex items-center justify-center shrink-0">
                <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-cyan-50/60 rounded-full pointer-events-none z-0" />
                
                {/* Floating Shapes */}
                <div className="absolute top-2 left-6 w-3 h-3 bg-amber-400 rounded-full" />
                <div className="absolute bottom-3 right-10 w-1.5 h-1.5 bg-red-500 rounded-full" />
                <div className="absolute bottom-2 left-3 w-45 h-45 border-[1.5px] border-amber-400/90 rounded transform rotate-12" />

                <div className="z-10 transform translate-y-1 scale-105">
                  {item.svgIcon}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyWanderOn;