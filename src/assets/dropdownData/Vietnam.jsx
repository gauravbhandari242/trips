// ================= IMPORTS =================
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  MapPin,
  Clock,
  Star,
  ArrowRight,
  Anchor,
  Coffee,
  Camera,
  Plane,
  Utensils,
  ChevronDown,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

// ================= COMPONENT =================
const Vietnam = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(null);
  const [expandedId, setExpandedId] = useState(null); // Added state for card expansion

  // ================= PACKAGES =================
  const packages = [
    {
      id: 1,
      name: "Ha Long Bay Cruise Deluxe",
      days: "4 Days / 3 Nights",
      price: "32,500",
      rating: 5.0,
      category: "Cruise",
      img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800",
      location: "Ha Long Bay",
      description: "Experience overnight luxury cruising, emerald water kayaking, and exploring hidden limestone caves.",
      includes: ["4-Star Cruise Stay", "All Meals Boarding", "Guided Kayaking Safaris"]
    },
    {
      id: 2,
      name: "Hanoi & Ninh Binh Heritage",
      days: "6 Days / 5 Nights",
      price: "39,000",
      rating: 4.8,
      category: "Culture",
      img: "https://images.unsplash.com/photo-1555661530-68c8e98db4e6?auto=format&fit=crop&w=800",
      location: "Hanoi",
      description: "Immerse yourself in ancient architecture, local street food trails, and premium private rowing boat tours.",
      includes: ["Boutique Hotels", "Traditional Food Walks", "Rowboat Entrance Passes"]
    },
    {
      id: 3,
      name: "Da Nang & Hoi An Lanterns",
      days: "5 Days / 4 Nights",
      price: "35,000",
      rating: 4.9,
      category: "City",
      img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800",
      location: "Da Nang",
      description: "Witness the magnificent Golden Hand Bridge and walk the historic glowing lantern-lit streets of Hoi An.",
      includes: ["Ba Na Hills Cable Car", "Heritage Walking Tour", "Airport Transfers"]
    },
    {
      id: 4,
      name: "Ho Chi Minh City & Mekong",
      days: "5 Days / 4 Nights",
      price: "31,000",
      rating: 4.7,
      category: "History",
      img: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800",
      location: "Ho Chi Minh",
      description: "Explore Cu Chi Tunnels, dynamic city landmarks, and authentic floating markets of the Mekong Delta.",
      includes: ["Tunnel Historic Tour", "Mekong Delta Cruise", "Daily Breakfast Buffet"]
    },
    {
      id: 5,
      name: "Sapa Mountain Escape",
      days: "6 Days / 5 Nights",
      price: "42,000",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800",
      location: "Sapa",
      description: "Trek through majestic emerald rice terraces and interact closely with traditional tribal hill villages.",
      includes: ["Fansipan Cable Car", "Mountain View Resort", "Expert Trekking Guides"]
    },
    {
      id: 6,
      name: "Phu Quoc Island Paradise",
      days: "5 Days / 4 Nights",
      price: "38,500",
      rating: 4.8,
      category: "Beach",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800",
      location: "Phu Quoc",
      description: "Unwind on pristine white-sand beaches, go sunset snorkeling, and visit premium theme parks.",
      includes: ["Beachfront Luxury Resort", "Island Snorkeling Boat", "Theme Park Entry Tickets"]
    },
    {
      id: 7,
      name: "Luxury Hanoi Escape",
      days: "5 Days / 4 Nights",
      price: "48,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800",
      location: "Hanoi",
      description: "Indulge in 5-star colonial heritage stays, premium fine-dining experiences, and personalized wellness treatments.",
      includes: ["5-Star Colonial Stay", "Fine-Dining Tasting Menu", "Private Chauffeur Car"]
    },
    {
      id: 8,
      name: "Mui Ne Sand Dunes",
      days: "4 Days / 3 Nights",
      price: "30,000",
      rating: 4.7,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=800",
      location: "Mui Ne",
      description: "Experience desert-style white and red sand dunes, quad biking, and beautiful coastal fishing village vibes.",
      includes: ["4x4 Dune Desert Safari", "Coastal Resort Stay", "Strait-line Sightseeing"]
    },
  ];

  // ================= FAQ =================
  const faqs = [
    {
      q: "Vietnam ke liye best time kab hai?",
      a: "Vietnam visit karne ka best time November se April tak hota hai jab Mausam sunehra aur dry rehta hai.",
    },
    {
      q: "Kya Indians ke liye E-Visa available hai?",
      a: "Haan, Indian citizens easily online E-Visa portal se 30 days tak ka single ya multiple entry visa apply kar sakte hain.",
    },
    {
      q: "Vietnam honeymoon ke liye accha hai?",
      a: "Bilkul! Ha Long Bay mein overnight luxury cruise, Hoi An ke romantic lantern markets aur Phu Quoc ke private beaches isse perfect banate hain.",
    },
    {
      q: "Vietnam safe country hai?",
      a: "Vietnam solo travelers, females aur families sabhi ke liye ek highly safe aur welcoming country hai.",
    },
    {
      q: "Vietnam ka famous food kya hai?",
      a: "Pho (noodle soup), Banh Mi (Vietnamese sandwich) aur condensed milk wali iconic Vietnamese Iced Coffee sabse behtareen hain.",
    },
    {
      q: "Vietnam trip ka average budget kitna hota hai?",
      a: "Flights ke alawa, Vietnam packages generally ₹30,000 se ₹60,000 tak start hote hain depend karta hai aapke days par.",
    },
  ];

  // ================= FOOD & CULTURE DATA =================
  const culturalHighlights = [
    {
      title: "Traditional Pho",
      desc: "Rich bone broth packed with fresh herbs, rice noodles, and tender meat slices.",
      icon: <Utensils className="w-6 h-6 text-emerald-600" />,
      img: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=500",
    },
    {
      title: "Egg Coffee",
      desc: "Hanoi's creamy masterpiece made from whisked egg yolk and robust dark coffee.",
      icon: <Coffee className="w-6 h-6 text-emerald-600" />,
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500",
    },
    {
      title: "Lantern Festival",
      desc: "Experience Hoi An's old town when lights go off and thousands of colored silk lamps glow.",
      icon: <Sparkles className="w-6 h-6 text-emerald-600" />,
      img: "https://images.unsplash.com/photo-1555661530-68c8e98db4e6?auto=format&fit=crop&w=500",
    },
  ];

  // ================= FILTER LOGIC =================
  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter((pkg) => pkg.category === activeFilter);

  const toggleCardExpansion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-[#F8FAFB] min-h-screen overflow-x-hidden font-sans selection:bg-emerald-800 selection:text-white">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.45]"
          alt="Vietnam Landscape"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/80" />
        
        <div className="relative z-10 text-center px-4 md:px-6 max-w-5xl">
          <span className="text-emerald-400 font-black tracking-[0.3em] md:tracking-[0.4em] uppercase text-[10px] md:text-sm block mb-4 md:mb-6">
            Ancient Soul, Vibrant Spirit
          </span>
          <h1 className="text-5xl sm:text-7xl md:text-[9rem] font-black text-white tracking-tight leading-none uppercase">
            VIET<span className="text-emerald-500">NAM</span>
          </h1>
          <p className="text-white/80 text-xs sm:text-sm md:text-2xl max-w-3xl mx-auto mt-4 md:mt-6 leading-relaxed italic">
            Explore emerald bays, glowing lantern streets, tropical beaches and unforgettable adventures.
          </p>
        </div>
      </section>

      {/* ================= MAIN CONTAINER ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 relative z-20 -mt-16">
        
        {/* ================= QUICK INFO CARD BAR ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {[
            { label: "Visa", val: "Easy E-Visa", icon: <Plane className="w-5 h-5 text-emerald-600" /> },
            { label: "Currency", val: "Vietnamese Dong", icon: <Anchor className="w-5 h-5 text-emerald-600" /> },
            { label: "Food", val: "Pho & Banh Mi", icon: <Utensils className="w-5 h-5 text-emerald-600" /> },
            { label: "Vibe", val: "Authentic Bliss", icon: <Camera className="w-5 h-5 text-emerald-600" /> },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-5 border border-emerald-50 shadow-xl flex gap-4 items-center"
            >
              <div className="bg-emerald-50 p-3 rounded-2xl">{item.icon}</div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-black text-gray-400">{item.label}</p>
                <h4 className="text-sm md:text-base font-black text-gray-800">{item.val}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= FILTER SECTION ================= */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14 overflow-x-auto pb-2 scrollbar-none">
          {["All", "Cruise", "Culture", "City", "History", "Adventure", "Beach", "Luxury"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-5 py-2.5 md:px-7 md:py-3 rounded-2xl text-[10px] md:text-[11px] uppercase tracking-widest font-black transition-all whitespace-nowrap ${
                activeFilter === tab
                  ? "bg-emerald-800 text-white scale-105 shadow-xl"
                  : "bg-white text-gray-600 border border-emerald-100 hover:bg-emerald-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ================= PACKAGES GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-28">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => {
              const isExpanded = expandedId === pkg.id;
              return (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={!isExpanded ? { y: -8 } : {}}
                  className={`group bg-white rounded-[2.5rem] overflow-hidden border transition-all duration-300 flex flex-col ${
                    isExpanded ? "ring-2 ring-emerald-600 shadow-2xl scale-[1.01]" : "border-emerald-50 shadow-sm hover:shadow-xl"
                  }`}
                >
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={pkg.img}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute top-5 left-5 bg-emerald-900 text-white px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-black">
                      {pkg.category}
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-5">
                      <span className="bg-emerald-50 text-emerald-800 text-[11px] font-black px-4 py-2 rounded-xl flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" /> {pkg.days}
                      </span>
                      <span className="bg-gray-50 px-3 py-2 rounded-xl flex items-center text-sm font-black">
                        <Star className="w-4 h-4 text-orange-400 fill-orange-400 mr-1" /> {pkg.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-black text-gray-800 mb-2 leading-tight">
                      {pkg.name}
                    </h3>

                    <div className="flex items-center text-gray-500 text-sm mb-4">
                      <MapPin className="w-4 h-4 mr-2 text-emerald-600" /> {pkg.location}
                    </div>

                    {/* Smooth Expandable Details Section */}
                    <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100 my-4" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-100 space-y-4">
                          <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{pkg.description}</p>
                          <div className="space-y-2">
                            {pkg.includes.map((inc, i) => (
                              <div key={i} className="flex items-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-wider">
                                <CheckCircle2 size={14} className="text-emerald-600" /> {inc}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Panel Buttons */}
                    <div className="mt-auto pt-6 border-t border-emerald-50 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">Starting At</p>
                          <h4 className="text-2xl md:text-3xl font-black text-emerald-950">₹{pkg.price}</h4>
                        </div>
                        <button
                          onClick={() => (window.location.href = "/customized")}
                          className="bg-emerald-800 hover:bg-black text-white p-4 rounded-2xl transition-all shadow-md flex items-center justify-center"
                        >
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      </div>

                      <button
                        onClick={() => toggleCardExpansion(pkg.id)}
                        className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                          isExpanded ? "bg-slate-100 text-slate-500" : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                        }`}
                      >
                        {isExpanded ? "Hide Details" : "View Details"}
                        <ChevronDown size={14} className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                      </button>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ================= FOOD & CULTURE SHOWCASE SECTION ================= */}
        <section className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-emerald-600 font-black tracking-widest text-xs uppercase bg-emerald-50 px-4 py-2 rounded-full">Taste & Traditions</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 tracking-tight">Vietnamese Food & Culture</h2>
            <p className="text-slate-500 mt-3 text-sm md:text-base">Experience local lifestyles that make this country truly magical.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {culturalHighlights.map((cul, index) => (
              <div key={index} className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="h-52 overflow-hidden relative">
                  <img src={cul.img} alt={cul.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 left-4 bg-white p-3 rounded-xl shadow-lg">
                    {cul.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-black text-slate-800 mb-2">{cul.title}</h3>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{cul.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= FAQ ACCORDION SECTION ================= */}
        <section className="max-w-4xl mx-auto mb-24">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight uppercase">Frequently Asked Questions</h2>
            <p className="text-slate-500 mt-2 text-sm">Vietnam plan karne se pehle sabhi zaroori baatein jaan lijiye.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-emerald-50/60 overflow-hidden shadow-sm transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left outline-none"
                  >
                    <span className="font-black text-sm md:text-base text-slate-800 pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-emerald-700 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="p-5 md:p-6 pt-0 text-xs md:text-sm text-slate-500 border-t border-slate-50 bg-[#FCFDFD] leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Vietnam;