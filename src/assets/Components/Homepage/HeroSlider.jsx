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
    <div className="relative w-[92%] md:w-[85%] mx-auto mt-4 sm:mt-8 h-[220px] sm:h-[380px] lg:h-[340px] rounded-3xl overflow-hidden shadow-xl group select-none">
      
      {/* Slides Main Loop */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Core Engine */}
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transform transition-transform duration-[5000ms] ${
              index === current ? "scale-105" : "scale-100"
            }`}
          />

          {/* Dark Overlay Wrapper */}
          {/* Flex columns now items-start to keep everything beautifully structured together from the top/center */}
          <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/85 via-black/40 to-transparent flex flex-col justify-center px-5 sm:px-12 lg:px-16 py-4">
            
            <div className={`max-w-xl transition-all duration-700 transform ${
              index === current ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}>
              
              {/* Cyan Top Subtitle */}
              <p className="text-[#00bcd4] font-black tracking-widest uppercase text-[10px] sm:text-xs lg:text-sm mb-0.5 sm:mb-1.5">
                {slide.desc}
              </p>
              
              {/* Main Banner Titles */}
              <h1 className="text-3xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none uppercase">
                {slide.title}
              </h1>
              <h2 className="text-xl sm:text-4xl lg:text-5xl font-light text-white/90 italic tracking-wide font-serif -mt-0.5 sm:mt-1 mb-3 sm:mb-6">
                {slide.subtitle}
              </h2>

              {/* Price Badge Container: Directly stacked under fonts */}
              {/* Added a subtle pill rounding on the right side to maintain card flow layout */}
              <div className="bg-black/40 backdrop-blur-md border-l-[4px] sm:border-l-[6px] border-[#ffeb3b] pl-3 sm:pl-4 pr-5 sm:pr-6 py-1.5 sm:py-2 rounded-r-xl inline-block">
                <p className="text-white/60 text-[9px] sm:text-xs font-bold uppercase tracking-wider mb-0.5">
                  Starting Price
                </p>
                <div className="flex items-baseline gap-2 sm:gap-3">
                  <p className="text-lg sm:text-3xl lg:text-4xl font-black text-[#ffeb3b] tracking-tight">
                    {slide.price}
                  </p>
                  <p className="text-white/80 font-bold text-xs sm:text-base tracking-wide">
                    | {slide.days}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      ))}

      {/* Slider Desktop Controllers */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/30 hover:bg-white text-white hover:text-black backdrop-blur-sm rounded-full hidden sm:flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 border border-white/20"
      >
        <HiChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-[#00bcd4] hover:bg-[#0097a7] text-white rounded-full hidden sm:flex items-center justify-center shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <HiChevronRight size={24} />
      </button>

      {/* Progress Indicators Layer */}
      <div className="absolute bottom-4 right-4 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current ? "w-6 sm:w-8 bg-[#00bcd4]" : "w-1.5 bg-white/40 hover:bg-white"
            }`}
          />
        ))}
      </div>

    </div>
  );
};

export default HeroSlider;