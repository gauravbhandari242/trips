import React, { useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "FULL MOON",
    subtitle: "PARTY",
    desc: "Thailand’s wildest beach party!",
    price: "INR 49,999/-",
    days: "6N-7D",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
    title: "BEACH",
    subtitle: "VACATION",
    desc: "Enjoy the tropical vibes!",
    price: "INR 39,999/-",
    days: "5N-6D",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  // ✅ AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); 
    return () => clearInterval(interval);
  }, [current]);

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="relative w-[90%] md:w-[85%] mx-auto mt-8 h-[400px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
      
      {/* Slides Container */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image with Zoom Effect */}
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transform transition-transform duration-[5000ms] ${
              index === current ? "scale-110" : "scale-100"
            }`}
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center px-6 md:px-16">
            <div className={`max-w-xl transition-all duration-1000 delay-300 transform ${
              index === current ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}>
              <p className="text-[#00bcd4] font-bold tracking-widest uppercase text-sm mb-3">
                {slide.desc}
              </p>

              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-none">
                {slide.title}
              </h1>

              <h2 className="text-3xl md:text-5xl font-light text-white/90 mb-6 italic">
                {slide.subtitle}
              </h2>

              <div className="bg-white/10 backdrop-blur-md border-l-4 border-[#ffeb3b] inline-block px-6 py-3 rounded-r-lg">
                <p className="text-white/70 text-xs font-bold uppercase tracking-tighter">Starting Price</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl md:text-3xl font-black text-[#ffeb3b]">{slide.price}</p>
                  <p className="text-white/80 font-medium text-sm">| {slide.days}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* ✅ Navigation Buttons - "WanderOn" Style */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white text-white hover:text-[#1a365d] backdrop-blur-md rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 border border-white/30"
      >
        <HiChevronLeft size={28} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-[#00bcd4] hover:bg-[#0097a7] text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <HiChevronRight size={28} />
      </button>

      {/* ✅ Animated Progress Dots */}
      <div className="absolute bottom-6 w-full flex justify-center gap-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-500 ${
              i === current ? "w-10 bg-[#00bcd4]" : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;