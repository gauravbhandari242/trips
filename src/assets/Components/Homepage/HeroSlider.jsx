import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const STATIC_SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title: "FULL MOON",
    subtitle: "PARTY",
    desc: "Thailand's wildest beach party!",
    price: "INR 49,999/-",
    days: "6N-7D",
    link: "/eventsFestivalsPage",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
    title: "BEACH",
    subtitle: "VACATION",
    desc: "Enjoy the tropical vibes!",
    price: "INR 39,999/-",
    days: "5N-6D",
    link: "/weekendGetawaysPage",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1468413253725-0d5181091126",
    title: "MALDIVES",
    subtitle: "ESCAPE",
    desc: "Luxury island vibes!",
    price: "INR 79,999/-",
    days: "4N-5D",
    link: "/luxury",
  },
];

const HeroSlider = () => {
  const navigate = useNavigate();
  const [slides, setSlides] = useState(STATIC_SLIDES);
  const [current, setCurrent] = useState(0);
  const scrollRef = useRef(null);

  // Fetch active banners from backend
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await fetch("/api/banners");
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          const active = data.data.filter((b) => b.active !== false);
          if (active.length > 0) {
            setSlides(
              active.map((b, i) => ({
                id: b._id || i,
                image: b.imageUrl || b.image || STATIC_SLIDES[i % STATIC_SLIDES.length].image,
                title: b.title || "WANDERON",
                subtitle: b.subtitle || "TRAVEL",
                desc: b.description || b.desc || "Explore the world!",
                price: b.price || "",
                days: b.duration || b.days || "",
                link: b.link || "/tripsPage",
              }))
            );
          }
        }
      } catch (err) {
        console.log("Using static banner slides.");
      }
    };
    fetchBanners();
  }, []);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [current, slides.length]);

  const scrollToSlide = (index) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({ left: width * index, behavior: "smooth" });
      setCurrent(index);
    }
  };

  const prevSlide = () => {
    scrollToSlide(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    scrollToSlide(current === slides.length - 1 ? 0 : current + 1);
  };

  let startX = 0;
  let endX = 0;
  const handleTouchStart = (e) => { startX = e.touches[0].clientX; };
  const handleTouchMove = (e) => { endX = e.touches[0].clientX; };
  const handleTouchEnd = () => {
    if (startX - endX > 50) nextSlide();
    if (endX - startX > 50) prevSlide();
  };

  return (
    <div className="relative w-[95%] sm:w-[90%] md:w-[85%] mx-auto mt-3 sm:mt-5">
      {/* HORIZONTAL SLIDER */}
      <div
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="flex overflow-x-hidden scroll-smooth rounded-2xl sm:rounded-3xl shadow-xl"
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="relative min-w-full h-[200px] xs:h-[240px] sm:h-[360px] md:h-[380px] lg:h-[420px] xl:h-[460px] overflow-hidden flex-shrink-0"
          >
            {/* IMAGE */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover scale-105"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/90 via-black/50 to-transparent flex flex-col justify-end sm:justify-center px-4 sm:px-10 lg:px-16 pb-10 sm:pb-0 py-0 sm:py-4">
              <div className="max-w-xs sm:max-w-md lg:max-w-xl">
                {/* DESC */}
                <p className="text-[#00bcd4] font-black tracking-widest uppercase text-[9px] sm:text-xs lg:text-sm mb-0.5 sm:mb-1.5">
                  {slide.desc}
                </p>

                {/* TITLE */}
                <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-none uppercase">
                  {slide.title}
                </h1>

                {/* SUBTITLE */}
                {slide.subtitle && (
                  <h2 className="text-base xs:text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-white/90 italic tracking-wide font-serif mt-0.5 sm:mt-1 mb-2 sm:mb-5">
                    {slide.subtitle}
                  </h2>
                )}

                {/* PRICE BOX */}
                {slide.price && (
                  <div className="bg-black/40 backdrop-blur-md border-l-[3px] sm:border-l-[5px] border-[#ffeb3b] pl-2.5 sm:pl-4 pr-4 sm:pr-6 py-1 sm:py-2 rounded-r-xl inline-block">
                    <p className="text-white/60 text-[8px] sm:text-xs font-bold uppercase tracking-wider mb-0.5">
                      Starting Price
                    </p>
                    <div className="flex items-baseline gap-1.5 sm:gap-3">
                      <p className="text-sm xs:text-base sm:text-2xl lg:text-3xl font-black text-[#ffeb3b] tracking-tight">
                        {slide.price}
                      </p>
                      {slide.days && (
                        <p className="text-white/80 font-bold text-[10px] sm:text-sm tracking-wide">
                          | {slide.days}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* CTA BUTTON */}
                {slide.link && (
                  <div className="mt-2.5 sm:mt-4">
                    <button
                      onClick={() => {
                        if (slide.link.startsWith("http")) {
                          window.open(slide.link, "_blank", "noopener,noreferrer");
                        } else {
                          navigate(slide.link);
                        }
                      }}
                      className="inline-block bg-[#00bcd4] hover:bg-[#0097a7] active:scale-95 text-white text-[9px] sm:text-xs font-black uppercase tracking-widest px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg sm:rounded-xl transition-all shadow-lg"
                    >
                      Explore Now →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* LEFT BUTTON — hidden on xs, small on sm, normal on md+ */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 bg-black/40 hover:bg-white text-white hover:text-black backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 border border-white/20 shadow-md"
      >
        <HiChevronLeft size={18} className="sm:hidden" />
        <HiChevronLeft size={24} className="hidden sm:block" />
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 bg-[#00bcd4] hover:bg-[#0097a7] text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
      >
        <HiChevronRight size={18} className="sm:hidden" />
        <HiChevronRight size={24} className="hidden sm:block" />
      </button>

      {/* INDICATORS */}
      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToSlide(i)}
            className={`h-1 sm:h-1.5 rounded-full transition-all duration-500 ${
              i === current
                ? "w-5 sm:w-8 bg-[#00bcd4]"
                : "w-1.5 sm:w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;