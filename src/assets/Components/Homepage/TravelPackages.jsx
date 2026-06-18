import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { HiOutlineCalendar, HiOutlineClock, HiChevronRight, HiChevronLeft } from "react-icons/hi";
import { useNavigate } from "react-router-dom"; 

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";

const monthlyData = {
  "MAY '26": [
    { id: 101, title: "8 Days Spiti Bike Trip: Ride to Tibet's Edge", price: "27,999", oldPrice: "30,999", duration: "7N/8D", dates: "30 May", img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800" },
    { id: 102, title: "3 Days Triund Trek: Dharamkot & McLeodGanj", price: "7,499", oldPrice: "8,999", duration: "2N/3D", dates: "15 May", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800" },
    { id: 103, title: "Kareri Lake Trek: 3 Days Trip From Delhi", price: "8,499", oldPrice: "9,999", duration: "2N/3D", dates: "22 May", img: "https://images.unsplash.com/photo-1596395819057-e37f55a8510a?q=80&w=800" },
    { id: 104, title: "Bir Billing Escape: Paragliding & Camping", price: "8,999", oldPrice: "10,999", duration: "2N/3D", dates: "10 May", img: "https://images.unsplash.com/photo-1533550820246-43a4bb4c0716?q=80&w=800" },
  ],
  "JUN '26": [
    { id: 201, title: "Leh Ladakh Expedition: The Ultimate Pass", price: "35,000", oldPrice: "42,000", duration: "9N/10D", dates: "12 Jun", img: "https://images.unsplash.com/photo-1583997052301-0042b33fc598?q=80&w=800" },
    { id: 202, title: "Kasol Riverside Camping & Kheerganga", price: "6,500", oldPrice: "8,000", duration: "3N/4D", dates: "18 Jun", img: "https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800" },
    { id: 203, title: "Manali Adventure: Solang & Rohtang", price: "9,999", oldPrice: "12,500", duration: "4N/5D", dates: "20 Jun", img: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=800" },
    { id: 204, title: "Tirthan Valley: Offbeat Himachal", price: "11,200", oldPrice: "14,000", duration: "4N/5D", dates: "25 Jun", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800" },
  ],
  "JUL '26": [
    { id: 201, title: "Leh Ladakh Expedition: The Ultimate Pass", price: "35,000", oldPrice: "42,000", duration: "9N/10D", dates: "12 Jun", img: "https://images.unsplash.com/photo-1583997052301-0042b33fc598?q=80&w=800" },
    { id: 202, title: "Kasol Riverside Camping & Kheerganga", price: "6,500", oldPrice: "8,000", duration: "3N/4D", dates: "18 Jun", img: "https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800" },
    { id: 203, title: "Manali Adventure: Solang & Rohtang", price: "9,999", oldPrice: "12,500", duration: "4N/5D", dates: "20 Jun", img: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=800" },
    { id: 204, title: "Tirthan Valley: Offbeat Himachal", price: "11,200", oldPrice: "14,000", duration: "4N/5D", dates: "25 Jun", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800" },
  ],
  "AUG '26": [
    { id: 301, title: "10D Spain Backpacking: La Tomatina Edition", price: "1,49,990", oldPrice: "1,69,990", duration: "9N/10D", dates: "25 Aug", img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800" },
    { id: 302, title: "7D Spiti Valley: Journey to Tibet's Edge", price: "23,499", oldPrice: "26,999", duration: "6N/7D", dates: "12 Aug", img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800" },
    { id: 303, title: "10D Spain Community Trip with Ibiza", price: "1,89,990", oldPrice: "2,19,990", duration: "9N/10D", dates: "25 Aug", img: "https://images.unsplash.com/photo-1504019347908-b45f9b0b3dd2?q=80&w=800" },
    { id: 304, title: "8D Spiti Bike Trip: Ride to Tibet's Edge", price: "27,999", oldPrice: "30,999", duration: "7N/8D", dates: "18 Aug", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800" },
  ],
  "SEP '26": [
    { id: 301, title: "10D Spain Backpacking: La Tomatina Edition", price: "1,49,990", oldPrice: "1,69,990", duration: "9N/10D", dates: "25 Aug", img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800" },
    { id: 302, title: "7D Spiti Valley: Journey to Tibet's Edge", price: "23,499", oldPrice: "26,999", duration: "6N/7D", dates: "12 Aug", img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800" },
    { id: 303, title: "10D Spain Community Trip with Ibiza", price: "1,89,990", oldPrice: "2,19,990", duration: "9N/10D", dates: "25 Aug", img: "https://images.unsplash.com/photo-1504019347908-b45f9b0b3dd2?q=80&w=800" },
    { id: 304, title: "8D Spiti Bike Trip: Ride to Tibet's Edge", price: "27,999", oldPrice: "30,999", duration: "7N/8D", dates: "18 Aug", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800" },
  ],
  "OCT '26": [
    { id: 201, title: "Leh Ladakh Expedition: The Ultimate Pass", price: "35,000", oldPrice: "42,000", duration: "9N/10D", dates: "12 Jun", img: "https://images.unsplash.com/photo-1583997052301-0042b33fc598?q=80&w=800" },
    { id: 202, title: "Kasol Riverside Camping & Kheerganga", price: "6,500", oldPrice: "8,000", duration: "3N/4D", dates: "18 Jun", img: "https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800" },
    { id: 203, title: "Manali Adventure: Solang & Rohtang", price: "9,999", oldPrice: "12,500", duration: "4N/5D", dates: "20 Jun", img: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=800" },
    { id: 204, title: "Tirthan Valley: Offbeat Himachal", price: "11,200", oldPrice: "14,000", duration: "4N/5D", dates: "25 Jun", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800" },
  ],
  "NOV '26": [
    { id: 201, title: "Leh Ladakh Expedition: The Ultimate Pass", price: "35,000", oldPrice: "42,000", duration: "9N/10D", dates: "12 Jun", img: "https://images.unsplash.com/photo-1583997052301-0042b33fc598?q=80&w=800" },
    { id: 202, title: "Kasol Riverside Camping & Kheerganga", price: "6,500", oldPrice: "8,000", duration: "3N/4D", dates: "18 Jun", img: "https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800" },
    { id: 203, title: "Manali Adventure: Solang & Rohtang", price: "9,999", oldPrice: "12,500", duration: "4N/5D", dates: "20 Jun", img: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=800" },
    { id: 204, title: "Tirthan Valley: Offbeat Himachal", price: "11,200", oldPrice: "14,000", duration: "4N/5D", dates: "25 Jun", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800" },
  ],
  "DEC '26": [
    { id: 101, title: "8 Days Spiti Bike Trip: Ride to Tibet's Edge", price: "27,999", oldPrice: "30,999", duration: "7N/8D", dates: "30 May", img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800" },
    { id: 102, title: "3 Days Triund Trek: Dharamkot & McLeodGanj", price: "7,499", oldPrice: "8,999", duration: "2N/3D", dates: "15 May", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800" },
    { id: 103, title: "Kareri Lake Trek: 3 Days Trip From Delhi", price: "8,499", oldPrice: "9,999", duration: "2N/3D", dates: "22 May", img: "https://images.unsplash.com/photo-1596395819057-e37f55a8510a?q=80&w=800" },
    { id: 104, title: "Bir Billing Escape: Paragliding & Camping", price: "8,999", oldPrice: "10,999", duration: "2N/3D", dates: "10 May", img: "https://images.unsplash.com/photo-1533550820246-43a4bb4c0716?q=80&w=800" },
  ],
  "JAN '27": [
    { id: 301, title: "10D Spain Backpacking: La Tomatina Edition", price: "1,49,990", oldPrice: "1,69,990", duration: "9N/10D", dates: "25 Aug", img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800" },
    { id: 302, title: "7D Spiti Valley: Journey to Tibet's Edge", price: "23,499", oldPrice: "26,999", duration: "6N/7D", dates: "12 Aug", img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800" },
    { id: 303, title: "10D Spain Community Trip with Ibiza", price: "1,89,990", oldPrice: "2,19,990", duration: "9N/10D", dates: "25 Aug", img: "https://images.unsplash.com/photo-1504019347908-b45f9b0b3dd2?q=80&w=800" },
    { id: 304, title: "8D Spiti Bike Trip: Ride to Tibet's Edge", price: "27,999", oldPrice: "30,999", duration: "7N/8D", dates: "18 Aug", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800" },
  ],
  "FEB '27": [
    { id: 201, title: "Leh Ladakh Expedition: The Ultimate Pass", price: "35,000", oldPrice: "42,000", duration: "9N/10D", dates: "12 Jun", img: "https://images.unsplash.com/photo-1583997052301-0042b33fc598?q=80&w=800" },
    { id: 202, title: "Kasol Riverside Camping & Kheerganga", price: "6,500", oldPrice: "8,000", duration: "3N/4D", dates: "18 Jun", img: "https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800" },
    { id: 203, title: "Manali Adventure: Solang & Rohtang", price: "9,999", oldPrice: "12,500", duration: "4N/5D", dates: "20 Jun", img: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=800" },
    { id: 204, title: "Tirthan Valley: Offbeat Himachal", price: "11,200", oldPrice: "14,000", duration: "4N/5D", dates: "25 Jun", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800" },
  ],
  "MAR '27": [
    { id: 1001, title: "Holi Special: Mathura & Vrindavan Trip", price: "8,999", oldPrice: "10,999", duration: "2N/3D", dates: "12 Mar", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800" },
    { id: 1002, title: "Rishikesh Rafting & Camping Adventure", price: "6,499", oldPrice: "7,999", duration: "2N/3D", dates: "20 Mar", img: "https://images.unsplash.com/photo-1533550820246-43a4bb4c0716?q=80&w=800" },
    { id: 1003, title: "Nainital & Mukteshwar Weekend Escape", price: "9,499", oldPrice: "11,500", duration: "2N/3D", dates: "27 Mar", img: "https://images.unsplash.com/photo-1596395819057-e37f55a8510a?q=80&w=800" },
    { id: 1004, title: "Bir Billing Paragliding & Camping", price: "8,999", oldPrice: "10,999", duration: "2N/3D", dates: "8 Mar", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800" },
  ],
  "APR '27": [
    { id: 1101, title: "Chopta Tungnath Trek: Spring Edition", price: "12,999", oldPrice: "15,000", duration: "3N/4D", dates: "5 Apr", img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800" },
    { id: 1102, title: "Kerala Backwaters Houseboat Trip", price: "18,499", oldPrice: "21,000", duration: "4N/5D", dates: "15 Apr", img: "https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800" },
    { id: 1103, title: "Darjeeling & Sikkim Blossom Tour", price: "16,999", oldPrice: "19,999", duration: "5N/6D", dates: "22 Apr", img: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=800" },
    { id: 1104, title: "Hampta Pass Trek: Himachal Adventure", price: "16,499", oldPrice: "19,999", duration: "5N/6D", dates: "28 Apr", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800" },
  ],
};

const dates = ["MAY '26", "JUN '26", "JUL '26", "AUG '26", "SEP '26", "OCT '26", "NOV '26", "DEC '26", "JAN '27", "FEB '27", "MAR '27", "APR '27"];

const TravelPackages = () => {
  const navigate = useNavigate(); 
  const [selectedDate, setSelectedDate] = useState("JUL '26");
  const [swiperRef, setSwiperRef] = useState(null);

  const currentIndex = dates.indexOf(selectedDate);
  const currentPackages = monthlyData[selectedDate] || [];

  const handleNext = () => {
    if (swiperRef) {
      if (swiperRef.isEnd) {
        if (currentIndex < dates.length - 1) {
          setSelectedDate(dates[currentIndex + 1]);
        }
      } else {
        swiperRef.slideNext();
      }
    }
  };

  const handlePrev = () => {
    if (swiperRef) {
      if (swiperRef.isBeginning) {
        if (currentIndex > 0) {
          setSelectedDate(dates[currentIndex - 1]);
        }
      } else {
        swiperRef.slidePrev();
      }
    }
  };

  useEffect(() => {
    if (swiperRef) {
      swiperRef.slideTo(0, 0);
    }
  }, [selectedDate, swiperRef]);

  return (
    <div className="max-w-7xl mx-auto py-6 md:py-12 px-4 overflow-hidden">
      
      {/* Header with View All Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl md:text-3xl font-bold">
          Upcoming Community Trips
        </h2>
        {/* Desktop View All Button */}
        <button 
          onClick={() => navigate("/upcoming-expeditions")}
          className="hidden md:block px-5 py-2 border-2 border-[#00bcd4] text-[#00bcd4] rounded-full font-bold hover:bg-[#00bcd4] hover:text-white transition-all shadow-sm"
        >
          View All Trips
        </button>
      </div>

      {/* Month Filter */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        {dates.map((date) => (
          <button
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              selectedDate === date
                ? "bg-[#00bcd4] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {date}
          </button>
        ))}
      </div>

      {/* Slider Container */}
      <div className="relative w-full">
        <Swiper
          modules={[Navigation]}
          onSwiper={setSwiperRef}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {currentPackages.map((pkg) => (
            <SwiperSlide key={pkg.id}>
              <div className="relative h-[420px] md:h-[480px] rounded-[10px] overflow-hidden shadow-lg mx-1">
                <img
                  src={pkg.img}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />

                {/* Price Label */}
                <div className="absolute top-4 left-4 bg-yellow-300 px-3 py-1 rounded-full text-xs font-bold shadow-sm text-black">
                  ₹{pkg.price}
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 p-4 text-white bg-gradient-to-t from-black/90 via-black/40 to-transparent w-full">
                  <h3 className="font-bold text-sm md:text-base mb-2">
                    {pkg.title}
                  </h3>

                  <div className="flex justify-between text-xs opacity-90">
                    <span className="flex items-center gap-1">
                      <HiOutlineClock className="text-[#00bcd4]" /> {pkg.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiOutlineCalendar className="text-[#00bcd4]" /> {pkg.dates}
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          onClick={handlePrev}
          className="absolute left-1 md:-left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-[#00bcd4]/90 md:bg-[#00bcd4] rounded-full flex items-center justify-center text-white shadow-lg"
        >
          <HiChevronLeft size={20} />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-1 md:-right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 bg-[#00bcd4]/90 md:bg-[#00bcd4] rounded-full flex items-center justify-center text-white shadow-lg"
        >
          <HiChevronRight size={20} />
        </button>
      </div>
      

      {/* Mobile "View All" Button */}
      <div className="mt-8 md:hidden">
        <button 
          onClick={() => navigate("/upcoming-expeditions")}
          className="w-full py-3 border-2 border-[#00bcd4] text-[#00bcd4] rounded-xl font-bold active:bg-[#00bcd4] active:text-white transition-all transform active:scale-95 shadow-sm"
        >
          View All Trips
        </button>
      </div>
    </div>
  );
};

export default TravelPackages;