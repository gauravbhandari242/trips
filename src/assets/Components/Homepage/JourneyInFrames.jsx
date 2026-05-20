import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { HiOutlineLocationMarker, HiChevronLeft, HiChevronRight } from "react-icons/hi";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const frames = [
  { id: 1, location: "Vietnam", img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800" },
  { id: 2, location: "Dubai", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800" },
  { id: 3, location: "Bhutan", img: "https://images.unsplash.com/photo-1578516122847-792037ef460d?auto=format&fit=crop&w=800" },
  { id: 4, location: "Kerala", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800" },
  { id: 5, location: "Bali", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800" },
  { id: 6, location: "Thailand", img: "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&w=800" },
  { id: 7, location: "Maldives", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800" },
];

const JourneyInFrames = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [init, setInit] = useState(false);

  return (
    <div className="bg-white  px-4 md:px-10 lg:px-20 overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a365d] tracking-tight uppercase">
          Journey In Frames
        </h2>
        <p className="text-gray-500 font-medium mt-2 italic">Picture Perfect Moments</p>
      </div>

      {/* Main Slider Wrapper */}
      <div className="relative max-w-7xl mx-auto group">
        <Swiper
          key={init ? "initialized" : "initializing"} // Force re-render to attach refs
          modules={[Navigation]}
          onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
            setInit(true);
          }}
          spaceBetween={20}
          slidesPerView={1} // Mobile default
          slidesPerGroup={1}
          breakpoints={{
            640: { 
                slidesPerView: 2, 
                slidesPerGroup: 2 
            },
            1024: { 
                slidesPerView: 4, // 4 cards shown in front
                slidesPerGroup: 4, // Move 4 cards at a time on click
                allowTouchMove: false // Optional: Disable dragging so users MUST use buttons
            },
          }}
          className="relative"
        >
          {frames.map((frame) => (
            <SwiperSlide key={frame.id} className="pb-4">
              <div className="relative h-[400px] md:h-[480px] w-full overflow-hidden transition-all duration-700 rounded-2xl shadow-xl group/card hover:shadow-2xl">
                <img
                  src={frame.img}
                  alt={frame.location}
                  className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Destination Location Badge */}
                <div className="absolute bottom-6 left-5 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-bold border border-white/30 shadow-lg group-hover/card:bg-[#00bcd4] transition-colors">
                  <HiOutlineLocationMarker className="text-white" size={18} />
                  {frame.location}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button 
          ref={prevRef}
          className="absolute -left-2 md:-left-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 bg-[#00bcd4] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-gray-50 transition-all border border-gray-100 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <HiChevronLeft size={28} />
        </button>

        <button 
          ref={nextRef}
          className="absolute -right-2 md:-right-8 top-1/2 -translate-y-1/2 z-50 w-10  h-10 bg-[#00bcd4] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#0097a7] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <HiChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};

export default JourneyInFrames;