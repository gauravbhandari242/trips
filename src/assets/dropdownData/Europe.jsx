import React, { useState, useRef } from "react";
import {
  Clock,
  Star,
  ArrowRight,
  Zap,
  Globe,
  Utensils,
  Hotel,
  ChevronDown,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

const Europe = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showBookingPage, setShowBookingPage] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Ref for smooth scrolling down to contents
  const mainContentRef = useRef(null);

  const scrollToContent = () => {
    mainContentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // =================================================
  // PACKAGES
  // =================================================
  const packages = [
    {
      id: 1,
      name: "Switzerland Magic",
      days: "7 Days / 6 Nights",
      price: "1,45,000",
      rating: 4.9,
      category: "Luxury",
      location: "Switzerland",
      image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200",
      details: "Enjoy Swiss Alps, scenic train rides, luxury hotels, lake cruises, and snow adventures.",
    },
    {
      id: 2,
      name: "Paris & Amsterdam",
      days: "6 Days / 5 Nights",
      price: "1,20,000",
      rating: 4.8,
      category: "Trending",
      location: "France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200",
      details: "Visit Eiffel Tower, Amsterdam canals, cafes, museums, and romantic European streets.",
    },
    {
      id: 3,
      name: "Italy Renaissance",
      days: "8 Days / 7 Nights",
      price: "1,60,000",
      rating: 4.7,
      category: "Best Seller",
      location: "Italy",
      image: "https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=1200",
      details: "Explore Rome, Venice, Florence, pizza streets, ancient architecture, and art museums.",
    },
    {
      id: 4,
      name: "London Explorer",
      days: "5 Days / 4 Nights",
      price: "98,000",
      rating: 4.6,
      category: "Trending",
      location: "London",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200",
      details: "Experience London Eye, Thames cruise, Buckingham Palace, shopping streets, and nightlife.",
    },
    {
      id: 5,
      name: "Greek Island Hopping",
      days: "10 Days / 9 Nights",
      price: "1,85,000",
      rating: 4.9,
      category: "Luxury",
      location: "Greece",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200",
      details: "Santorini sunsets, blue domes, island cruises, beach clubs, and luxury stays.",
    },
    {
      id: 6,
      name: "Spain Fiesta",
      days: "7 Days / 6 Nights",
      price: "1,15,000",
      rating: 4.5,
      category: "Best Seller",
      location: "Spain",
      image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200",
      details: "Barcelona nightlife, beaches, football vibes, delicious food, and cultural festivals.",
    },
    {
      id: 7,
      name: "Icelandic Northern Lights",
      days: "6 Days / 5 Nights",
      price: "1,95,000",
      rating: 5.0,
      category: "Luxury",
      location: "Iceland",
      image: "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=1200",
      details: "Witness Northern lights, soak in Blue Lagoon, explore golden circle waterfalls and volcanic ice caves.",
    },
    {
      id: 8,
      name: "Eastern Europe Imperial",
      days: "9 Days / 8 Nights",
      price: "1,35,000",
      rating: 4.7,
      category: "Best Seller",
      location: "Prague & Budapest",
      image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200",
      details: "Vibrant nightlife of Budapest ruin bars, majestic Prague castles, and scenic Danube river cruises.",
    },
    {
      id: 9,
      name: "Scandinavia Wonders",
      days: "11 Days / 10 Nights",
      price: "2,40,000",
      rating: 4.9,
      category: "Luxury",
      location: "Norway & Sweden",
      image: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200",
      details: "Breathtaking Norwegian fjords, midnight sun experiences, and exploring sleek Scandinavian cities.",
    },
    {
      id: 10,
      name: "Austrian Alps & Vienna",
      days: "7 Days / 6 Nights",
      price: "1,28,000",
      rating: 4.8,
      category: "Trending",
      location: "Austria",
      image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1200",
      details: "Attend classical concerts in Vienna, tour historic palaces, and enjoy skiing vibes in Innsbruck.",
    }
  ];

  // =================================================
  // FAQ
  // =================================================
  const faqs = [
    {
      q: "Europe visit karne ka best time kya hai?",
      a: "May se September Europe travel ke liye best season mana jata hai.",
    },
    {
      q: "Kya flights included hoti hain?",
      a: "Flights optional hain. Aap custom package mein add kar sakte ho.",
    },
    {
      q: "Veg food milta hai kya?",
      a: "Haan, Europe mein Indian aur veg restaurants easily available hain.",
    },
  ];

  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter((pkg) => pkg.category === activeFilter);

  return (
    <div className="bg-slate-50 min-h-screen overflow-hidden">

      {/* ================================================= */}
      {/* OPTIMIZED HERO SECTION (NO AERO INDICATOR) */}
      {/* ================================================= */}
      <section className="relative min-h-[60vh] md:min-h-[75vh] flex items-center justify-center overflow-hidden bg-slate-950">
        
        {/* Background Video Implementation */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/40 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-85"
          >
            <source 
              src="/mixkit-beautiful-sunset-on-a-bay-from-above-4999-hd-ready.mp4" 
              type="video/mp4" 
            />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <p className="text-cyan-400 uppercase tracking-[0.35em] text-[10px] sm:text-xs font-black mb-4 drop-shadow">
            Premium Europe Tours
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[8rem] font-black text-white uppercase leading-[0.9] tracking-tighter drop-shadow-2xl">
            Europe
          
          </h1>

          <p className="text-white/80 mt-5 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed drop-shadow-md">
            Discover breathtaking landscapes, luxury experiences, romantic cities,
            and unforgettable European adventures.
          </p>

          <button 
            onClick={scrollToContent}
            className="mt-2 bg-cyan-500 hover:bg-white text-white hover:text-black px-8 py-3.5 rounded-2xl font-black shadow-lg shadow-cyan-500/20 transition-all duration-300 transform active:scale-95"
          >
            Explore Tours
          </button>
        </div>
      </section>

      {/* Anchor Element Target for Scroller */}
      <div ref={mainContentRef} className="scroll-mt-6" />

      {/* ================================================= */}
      {/* FILTER BUTTONS */}
      {/* ================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-30">
        <div className="bg-white rounded-3xl shadow-2xl p-3 sm:p-4 flex flex-wrap justify-center gap-3 border border-slate-100">
          {["All", "Best Seller", "Trending", "Luxury"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-5 py-3 rounded-2xl text-[11px] sm:text-sm font-black uppercase tracking-wider transition-all ${
                activeFilter === tab
                  ? "bg-cyan-500 text-white shadow-lg scale-105"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================= */}
      {/* FEATURES */}
      {/* ================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Hotel className="w-6 h-6 text-cyan-500" />, title: "Luxury Hotels" },
            { icon: <Globe className="w-6 h-6 text-cyan-500" />, title: "Visa Support" },
            { icon: <Utensils className="w-6 h-6 text-cyan-500" />, title: "Meals Included" },
            { icon: <ShieldCheck className="w-6 h-6 text-cyan-500" />, title: "Safe Travel" },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm text-center">
              <div className="w-14 h-14 rounded-2xl bg-cyan-50 flex items-center justify-center mx-auto mb-4">
                {item.icon}
              </div>
              <h3 className="font-black text-sm md:text-base text-slate-800">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================= */}
      {/* CARDS RESPONSIVE GRID */}
      {/* ================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col"
            >
              {/* IMAGE */}
              <div className="relative h-56 sm:h-60 overflow-hidden">
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-white/95 backdrop-blur shadow-sm text-gray-900 px-3 py-2 rounded-2xl text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
                    <Zap className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    {pkg.category}
                  </span>
                </div>

                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-cyan-300 mb-2">
                      <Clock className="w-3 h-3" />
                      <span className="text-[9px] uppercase font-black tracking-widest">{pkg.days}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                      {pkg.name}
                    </h3>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl px-3 py-2 flex items-center gap-1 text-white shrink-0">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-black text-sm">{pkg.rating}</span>
                  </div>
                </div>
              </div>

              {/* BODY */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-4 text-cyan-500">
                  <MapPin className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-black">{pkg.location}</span>
                </div>

                {/* SNAP DETAILS */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  <div className="bg-slate-50 rounded-2xl py-3 flex flex-col items-center border border-slate-100">
                    <Hotel className="w-4 h-4 text-cyan-500 mb-2" />
                    <span className="text-[8px] uppercase tracking-widest font-black text-slate-500">Hotels</span>
                  </div>
                  <div className="bg-slate-50 rounded-2xl py-3 flex flex-col items-center border border-slate-100">
                    <Utensils className="w-4 h-4 text-cyan-500 mb-2" />
                    <span className="text-[8px] uppercase tracking-widest font-black text-slate-500">Meals</span>
                  </div>
                  <div className="bg-slate-50 rounded-2xl py-3 flex flex-col items-center border border-slate-100">
                    <Globe className="w-4 h-4 text-cyan-500 mb-2" />
                    <span className="text-[8px] uppercase tracking-widest font-black text-slate-500">Visa</span>
                  </div>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-3">
                  {pkg.details}
                </p>

                {/* PRICE & TRIGGER */}
                <div className="mt-auto pt-4 border-t border-dashed border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-[8px] text-gray-400 uppercase font-black tracking-[0.25em] mb-1">Starting At</p>
                    <p className="text-xl sm:text-2xl font-black text-gray-900">₹{pkg.price}</p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedTrip(pkg);
                      setShowBookingPage(true);
                    }}
                    className="bg-cyan-500 hover:bg-black text-white h-11 w-11 sm:h-12 sm:w-12 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-110 active:scale-90"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================= */}
      {/* FAQ */}
      {/* ================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900">
            Common <span className="text-cyan-500">Questions</span>
          </h2>
          <p className="text-slate-500 mt-4 text-sm md:text-base">
            Europe trip ke baare mein sab kuch.
          </p>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-5 md:p-7 flex items-center justify-between text-left"
              >
                <span className="font-black text-gray-800 text-sm md:text-lg pr-5">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-cyan-500 transition-transform duration-300 ${
                    openFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openFaq === index && (
                <div className="px-5 md:px-7 pb-5 md:pb-7">
                  <div className="pt-5 border-t border-slate-100 text-slate-500 text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================================================= */}
      {/* ================================================= */}
{/* BOOKING PAGE OVERLAY (100% RESPONSIVE - NO SCROLL) */}
{/* ================================================= */}
{showBookingPage && selectedTrip && (
  <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
    <div className="bg-white w-full max-w-4xl rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl overflow-hidden relative border border-slate-100 flex flex-col my-auto max-h-[95vh] md:max-h-none">
      
      {/* HEADER - Single Row Ultra-Compact */}
      <div className="bg-white border-b border-slate-100 px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={() => {
              setShowBookingPage(false);
              setSelectedTrip(null);
            }}
            className="w-8 h-8 sm:w-9 h-9 rounded-lg sm:rounded-xl bg-slate-50 hover:bg-cyan-500 hover:text-white flex items-center justify-center transition-all duration-300"
          >
            <ArrowLeft size={14} className="sm:hidden" />
            <ArrowLeft size={16} className="hidden sm:block" />
          </button>
          <div>
            <h2 className="text-sm sm:text-base md:text-lg font-black text-slate-900 leading-none">Customize Your Trip</h2>
            <p className="text-slate-400 text-[9px] sm:text-xs mt-0.5 sm:mt-1">Quick single step layout</p>
          </div>
        </div>
        
        {/* Top Floating Badge */}
        <span className="bg-cyan-50 text-cyan-600 border border-cyan-100 text-[9px] sm:text-[10px] font-black uppercase px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg">
          {selectedTrip.category}
        </span>
      </div>

      {/* TWO-COLUMN GRID - Responsive Width Handles */}
      <div className="p-4 sm:p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
        
        {/* LEFT COLUMN: VISUAL BANNER (Hides banner frame on small mobile profiles for 0% scroll layout) */}
        <div className="md:col-span-5 flex flex-row md:flex-col justify-between items-center md:items-stretch gap-3 md:gap-0 md:space-y-3 md:h-full">
          
          {/* Package Image - Hidden on micro mobile screen profiles */}
          <div className="relative hidden sm:block h-20 md:h-40 rounded-lg sm:rounded-xl overflow-hidden shadow-sm shrink-0 w-24 sm:w-32 md:w-full">
            <img
              src={selectedTrip.image}
              alt={selectedTrip.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1 min-h-0">
            <h1 className="text-base sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-tight">
              {selectedTrip.name}
            </h1>
            <p className="uppercase tracking-widest text-cyan-500 text-[9px] sm:text-[10px] font-black mt-0.5">
              {selectedTrip.days}
            </p>
            <p className="text-slate-500 text-[11px] sm:text-xs mt-1 md:mt-2 line-clamp-1 sm:line-clamp-2 md:line-clamp-3 leading-relaxed hidden mobile-details-block sm:block">
              {selectedTrip.details}
            </p>
          </div>

          <div className="pt-0 md:pt-2 md:border-t border-slate-100 shrink-0 text-right md:text-left">
            <span className="text-[8px] sm:text-[9px] text-slate-400 uppercase font-black tracking-wider block">Price Value</span>
            <div className="text-lg sm:text-xl md:text-2xl font-black text-slate-950 leading-none md:leading-normal">₹{selectedTrip.price}</div>
          </div>
        </div>

        {/* RIGHT COLUMN: COMPACT CONFIG FORM */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100 w-full">
          <h2 className="text-[11px] sm:text-xs md:text-sm font-black text-slate-900 uppercase tracking-wider mb-2.5 sm:mb-3">Booking Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
            <div className="sm:col-span-2">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-slate-200/80 bg-white rounded-lg px-3 py-2 sm:py-2.5 outline-none focus:border-cyan-500 text-xs transition-all"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-slate-200/80 bg-white rounded-lg px-3 py-2 sm:py-2.5 outline-none focus:border-cyan-500 text-xs transition-all"
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-slate-200/80 bg-white rounded-lg px-3 py-2 sm:py-2.5 outline-none focus:border-cyan-500 text-xs transition-all"
              />
            </div>
            <div className="sm:col-span-2">
              <input
                type="date"
                className="w-full border border-slate-200/80 bg-white rounded-lg px-3 py-2 sm:py-2.5 outline-none focus:border-cyan-500 text-xs text-slate-400 transition-all"
              />
            </div>
            <div className="sm:col-span-2">
              <textarea
                rows="2"
                placeholder="Special Requirements (Optional)..."
                className="w-full border border-slate-200/80 bg-white rounded-lg px-3 py-2 outline-none focus:border-cyan-500 text-xs transition-all resize-none"
              ></textarea>
            </div>
            
            <div className="sm:col-span-2 mt-1">
              <button className="w-full bg-slate-900 hover:bg-cyan-500 text-white py-2.5 sm:py-3 rounded-lg font-black text-xs uppercase tracking-wider transition-all duration-300 shadow-md active:scale-[0.98]">
                Confirm Booking
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default Europe;