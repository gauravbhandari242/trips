import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { HiOutlineLocationMarker, HiChevronLeft, HiChevronRight } from "react-icons/hi";

// Import Swiper core styles
import "swiper/css";
import "swiper/css/navigation";

const frames = [
  { id: 1, location: "Vietnam", img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800" },
  { id: 2, location: "Dubai", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800" },
  { id: 3, location: "Rajasthan", img: "https://images.unsplash.com/photo-1548252619-9b57a021a48d?auto=format&fit=crop&w=800" }, 
  { id: 4, location: "Kerala", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800" },
  { id: 5, location: "Bali", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800" },
  { id: 6, location: "Thailand", img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800" }, 
  { id: 7, location: "Goa", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800" },
];

const JourneyInFrames = () => {
  const navigate = useNavigate();
  const swiperRef = useRef(null);

  const handleCardClick = (location) => {
    // 1. Force screen window to top instantly before loading new view route
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const target = location.toLowerCase();
    
    // 2. Strict exact routing matches
    if (target.includes("vietnam")) {
      navigate("/destinations/vietnam");
    } else if (target.includes("dubai")) {
      navigate("/destinations/dubai");
    } else if (target.includes("rajasthan")) {
      navigate("/destinations/rajasthan");
    } else if (target.includes("kerala")) {
      navigate("/destinations/kerala");
    } else if (target.includes("bali")) {
      navigate("/destinations/bali");
    } else if (target.includes("thailand")) {
      navigate("/destinations/thailand");
    } else if (target.includes("goa")) {
      navigate("/destinations/goa");
    } else {
      // General dynamic query route search handle fallback
      navigate(`/tripsPage?search=${encodeURIComponent(location)}`);
    }
  };

  return (
    <div className="bg-white px-4 md:px-10 lg:px-20 overflow-hidden py-12">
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
          modules={[Navigation]}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={20}
          slidesPerView={1} 
          slidesPerGroup={1}
          breakpoints={{
            640: { 
                slidesPerView: 2, 
                slidesPerGroup: 2 
            },
            1024: { 
                slidesPerView: 4, 
                slidesPerGroup: 4, 
                allowTouchMove: false 
            },
          }}
          className="relative"
        >
          {frames.map((frame) => (
            <SwiperSlide key={frame.id} className="pb-2">
              <div 
                onClick={() => handleCardClick(frame.location)}
                className="relative h-[400px] md:h-[480px] w-full overflow-hidden transition-all duration-700 rounded-2xl shadow-xl group/card hover:shadow-2xl cursor-pointer"
              >
                <img
                  src={frame.img}
                  alt={frame.location}
                  className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800";
                  }}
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

        {/* Navigation Buttons Controls */}
        <button 
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute -left-2 md:-left-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 bg-[#00bcd4] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#0097a7] transition-all border border-gray-100"
          type="button"
        >
          <HiChevronLeft size={28} />
        </button>

        <button 
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute -right-2 md:-right-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 bg-[#00bcd4] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#0097a7] transition-all border border-gray-100"
          type="button"
        >
          <HiChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};

export default JourneyInFrames;