import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Testimonials = () => {
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  const testimonialData = [
    {
      id: 1,
      title: "Client Testimonials | WanderOn Experiences",
      videoUrl: "/197898-905833761_medium.mp4",
      logo: "/ooo.jpg",
    },
    {
      id: 2,
      title: "Meghalaya Backpacking Trip | Life at WanderOn",
      videoUrl: "mixkit-beautiful-sunset-on-a-bay-from-above-4999-hd-ready.mp4",
      logo: "/ooo.jpg",
    },
    {
      id: 3,
      title: "Meghalaya Backpacking Trip | Life at WanderOn",
      videoUrl: "mixkit-beautiful-sunset-on-a-bay-from-above-4999-hd-ready.mp4",
      logo: "/ooo.jpg",
    },
    // ... rest of your data
  ];

  return (
    <div className="bg-gray-50 py-10 px-4 md:px-0">
      <div className="relative w-full max-w-4xl mx-auto">

        {/* Navigation Arrows - Fixed for Responsiveness */}
        {/* Left Arrow: Hidden on tiny screens, inside on mobile, outside on desktop */}
        <button
          ref={(node) => setPrevEl(node)}
          className="absolute left-2 md:-left-16 top-[35%] md:top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-[#00A9CC] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#008ba8] transition-all active:scale-90 disabled:opacity-30"
          aria-label="Previous slide"
        >
          <HiChevronLeft size={24} className="md:w-7 md:h-7" />
        </button>

        {/* Main Card Container */}
        <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              prevEl,
              nextEl,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true // Makes dots look better on mobile
            }}
            spaceBetween={20}
            slidesPerView={1}
            className="testimonial-swiper"
          >
            {testimonialData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="p-3 md:p-6 pb-14 md:pb-16">

                  {/* Responsive Video Container */}
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-black shadow-inner">
                    <iframe
                      src={item.videoUrl}
                      title={item.title}
                      className="absolute top-0 left-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>

                  {/* Header/Info Section - Responsive text and spacing */}
                  <div className="mt-4 md:mt-6 flex items-center gap-3 md:gap-5 px-1">
                    <div className="w-10 h-10 md:w-14 md:h-14 bg-gray-50 rounded-full p-2 flex-shrink-0 flex items-center justify-center border border-gray-100">
                      <img
                        src={item.logo}
                        alt="WanderOn Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="text-base md:text-xl font-bold text-gray-800 leading-snug md:leading-tight line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Right Arrow */}
        <button
          ref={(node) => setNextEl(node)}
          className="absolute right-2 md:-right-16 top-[35%] md:top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-[#00A9CC] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#008ba8] transition-all active:scale-90 disabled:opacity-30"
          aria-label="Next slide"
        >
          <HiChevronRight size={24} className="md:w-7 md:h-7" />
        </button>
      </div>

      {/* Optional: Simple CSS override for pagination dots to match brand color */}
      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background: #00A9CC !important;
        }
        .swiper-pagination {
          bottom: 15px !important;
        }
      `}</style>
    </div>
  );
};

export default Testimonials;