import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper/modules";

const romanticEscapes = [
  { name: "Bali", price: "Rs. 42,999/-", image: "/OIP.webp" },
  { name: "Maldives", price: "Rs. 60,599/-", image: "/ppp.jpg" },
  { name: "Singapore", price: "Rs. 42,999/-", image: "/cop.jpg" },
  { name: "Thailand", price: "Rs. 47,999/-", image: "/jppg.jpg" },
  { name: "Vietnam", price: "Rs. 34,999/-", image: "/OIPpp.jpg" },
  { name: "Vietnam", price: "Rs. 34,999/-", image: "/OIP (1).webp" },
];

const RomanticEscapes = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [init, setInit] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="font-sans bg-gray-50 relative">
      <div className="max-w-[1250px] mx-auto py-10 px-6">
        <div className="relative rounded-3xl overflow-visible p-6 pb-2">
          
          {/* Banner Section */}
          <div className="relative h-[280px] w-full rounded-2xl overflow-hidden mb-16 z-0">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              alt="Romantic Escapes Banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent flex items-start justify-start p-10 pt-12">
              <div className="text-left text-white max-w-xl">
                <h1 className="text-xl sm:text-xl md:text-3xl font-extrabold tracking-tight">
                  Romantic Escapes
                </h1>
                <p className="mt-2 text-base sm:text-base md:text-xl font-light">
                  Where Forever Begins... Together!
                </p>
                <button 
                  onClick={() => navigate("/explore")}
                  className="mt-6 px-8 py-2 bg-yellow-400 text-black font-bold text-md rounded-xl shadow-lg hover:bg-yellow-500 transition duration-150"
                >
                  Explore
                </button>
              </div>
            </div>
          </div>

          {/* Slider Section */}
          <section className="relative w-full -mt-30 z-10 px-4">
            <Swiper
              // Error Fix: check if navigation exists before access
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              onSwiper={(swiper) => {
                setInit(true);
              }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              slidesPerView={1}
              spaceBetween={15}
              pagination={{
                clickable: true,
                el: ".swiper-pagination",
              }}
              modules={[Pagination, Navigation]}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
              className="mySwiper !pb-12"
            >
              {romanticEscapes.map((trip, index) => (
                <SwiperSlide key={index}>
                  <div className="relative group overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl h-[220px]">
                    <img
                      src={trip.image}
                      alt={trip.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white text-left">
                      <h2 className="text-lg font-extrabold">{trip.name}</h2>
                      <p className="text-[10px] opacity-90">
                        Starting Price {trip.price}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}

              {/* Navigation Arrows */}
              <div
                ref={prevRef}
                className="absolute left-[10px] top-[40%] -translate-y-1/2 z-30 p-1 bg-cyan-500 rounded-full cursor-pointer shadow-lg hover:bg-cyan-600 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </div>

              <div
                ref={nextRef}
                className="absolute right-[10px] top-[40%] -translate-y-1/2 z-30 p-1 bg-cyan-500 rounded-full cursor-pointer shadow-lg hover:bg-cyan-600 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </div>

              <div className="swiper-pagination !relative mt-6 flex justify-center"></div>
            </Swiper>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RomanticEscapes;