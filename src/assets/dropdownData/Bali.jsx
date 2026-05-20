// ================= IMPORTS =================
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  MapPin,
  Clock,
  Star,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Compass,
  Waves,
  Camera,
  Plane,
  ChevronDown,
  Utensils,
  Hotel,
  Sun,
  Heart,
  Sparkles,
  Palmtree,
} from "lucide-react";

// ================= COMPONENT =================
const Bali = () => {
  const [activeFilter, setActiveFilter] =
    useState("All");

  const [openFaq, setOpenFaq] =
    useState(null);

  // ================= BOOKING STATES =================
  const [selectedTrip, setSelectedTrip] =
    useState(null);

  const [showBookingPage, setShowBookingPage] =
    useState(false);

  // ================= PACKAGES =================
  const packages = [
    {
      id: 1,
      name: "Ubud Spiritual Retreat",
      days: "5D / 4N",
      price: "42,000",
      rating: 4.9,
      category: "Spiritual",
      image: "/0021.jpg",
      location: "Ubud",
      details:
        "Experience peaceful temples, rice terraces, yoga retreats, waterfalls and luxury jungle villas.",
    },

    {
      id: 2,
      name: "Seminyak Beach Bliss",
      days: "6D / 5N",
      price: "48,000",
      rating: 4.8,
      category: "Beach",
      image: "/0022.jpg",
      location: "Seminyak",
      details:
        "Enjoy beach clubs, luxury cafes, sunsets, shopping streets and premium beachfront stays.",
    },

    {
      id: 3,
      name: "Nusa Penida Adventure",
      days: "7D / 6N",
      price: "55,000",
      rating: 5.0,
      category: "Adventure",
      image: "/0023.jpg",
      location: "Nusa Penida",
      details:
        "Explore crystal beaches, island tours, snorkeling, cliff viewpoints and tropical adventures.",
    },

    {
      id: 4,
      name: "Uluwatu Sunset Magic",
      days: "4D / 3N",
      price: "35,000",
      rating: 4.7,
      category: "Luxury",
      image: "/0024.jpg",
      location: "Uluwatu",
      details:
        "Luxury cliffside resorts, sunset temples, beach lounges and romantic ocean experiences.",
    },

    {
      id: 5,
      name: "Kuta Surf Escape",
      days: "5D / 4N",
      price: "39,000",
      rating: 4.8,
      category: "Beach",
      image: "/0025.jpg",
      location: "Kuta",
      details:
        "Surf beaches, nightlife vibes, cafes, shopping and exciting Bali party experiences.",
    },

    {
      id: 6,
      name: "Bali Honeymoon Paradise",
      days: "6D / 5N",
      price: "69,000",
      rating: 5.0,
      category: "Luxury",
      image: "/0026.jpg",
      location: "Bali",
      details:
        "Private villas, floating breakfast, romantic dinners and unforgettable honeymoon memories.",
    },
  ];

  // ================= EXPERIENCES =================
  const experiences = [
    {
      title: "Floating Breakfast",
      image: "/0030.jpg",
      icon: <Utensils className="w-5 h-5" />,
    },

    {
      title: "Beach Clubs",
      image: "/0027.jpg",
      icon: <Palmtree className="w-5 h-5" />,
    },

    {
      title: "Waterfalls",
      image: "/0028.jpg",
      icon: <Waves className="w-5 h-5" />,
    },

    {
      title: "Temple Tours",
      image: "/0029.jpg",
      icon: <Sparkles className="w-5 h-5" />,
    },
  ];

  // ================= FAQ =================
  const faqs = [
    {
      q: "Bali visit karne ka best time kab hai?",
      a: "April se October Bali travel ke liye best season hai.",
    },

    {
      q: "Visa process kya hai?",
      a: "Indian citizens ko Visa on Arrival mil jata hai.",
    },

    {
      q: "Bali family trip ke liye safe hai?",
      a: "Haan, Bali families aur honeymooners dono ke liye perfect destination hai.",
    },

    {
      q: "Scooty rent milti hai?",
      a: "Haan, Bali me easily scooty aur private drivers available hain.",
    },
  ];

  // ================= FILTER =================
  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter(
          (pkg) =>
            pkg.category === activeFilter
        );

  // ================= RETURN =================
  return (
    <div className="bg-[#fdfaf5] overflow-hidden font-sans min-h-screen">

      {/* ================= HERO SECTION ================= */}

      <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">

        {/* VIDEO */}

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="/29224-374487088_medium.mp4"
            type="video/mp4"
          />
        </video>

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/60 z-[1]" />

        {/* GRADIENT */}

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/80 z-[2]" />

        {/* CONTENT */}

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-[10px] md:text-xs uppercase tracking-[0.3em] font-black mb-5">

              <Sun className="w-4 h-4 text-yellow-300" />

              Island Of Gods

            </span>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white tracking-tight leading-none">

              BA
              <span className="text-amber-400">
                LI
              </span>

            </h1>

            <p className="text-white/80 text-sm sm:text-base md:text-xl leading-relaxed max-w-2xl mx-auto mt-5">

              Luxury beaches, waterfalls,
              private villas, spiritual temples
              and unforgettable sunsets.

            </p>

          </motion.div>

        </div>

        {/* BOTTOM INFO CARDS */}

        <div className="absolute bottom-3 md:bottom-6 left-0 w-full z-20 px-4">

          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">

            {[
              {
                label: "Visa",
                val: "VoA Available",
                icon: (
                  <Plane className="w-5 h-5 text-amber-400" />
                ),
              },

              {
                label: "Best Time",
                val: "April - Oct",
                icon: (
                  <Compass className="w-5 h-5 text-amber-400" />
                ),
              },

              {
                label: "Vibe",
                val: "Zen & Luxury",
                icon: (
                  <Waves className="w-5 h-5 text-amber-400" />
                ),
              },

              {
                label: "Photos",
                val: "Instagrammable",
                icon: (
                  <Camera className="w-5 h-5 text-amber-400" />
                ),
              },
            ].map((item, i) => (

              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="cursor-pointer bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl p-3 md:p-5 hover:bg-white/20 transition-all"
              >

                <div className="bg-white/10 w-fit p-2 md:p-3 rounded-xl md:rounded-2xl mb-2 md:mb-3">

                  {item.icon}

                </div>

                <p className="text-[9px] md:text-[10px] uppercase font-black text-white/60 tracking-widest mb-1">

                  {item.label}

                </p>

                <h4 className="text-white text-xs md:text-lg font-black">

                  {item.val}

                </h4>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= FILTER BUTTONS ================= */}

      <section className="py-14 md:py-20 px-4">

        <div className="flex flex-wrap justify-center gap-3">

          {[
            "All",
            "Beach",
            "Spiritual",
            "Adventure",
            "Luxury",
          ].map((tab) => (

            <button
              key={tab}
              onClick={() =>
                setActiveFilter(tab)
              }
              className={`px-5 md:px-7 py-3 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${
                activeFilter === tab
                  ? "bg-amber-500 text-white shadow-xl"
                  : "bg-white border border-slate-100 text-slate-500 hover:bg-amber-50"
              }`}
            >

              {tab}

            </button>

          ))}

        </div>

      </section>

      {/* ================= PACKAGE GRID ================= */}

      <section className="max-w-7xl mx-auto px-4 pb-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">

          <AnimatePresence>

            {filteredPackages.map((pkg) => (

              <motion.div
                key={pkg.id}
                layout
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all flex flex-col"
              >

                {/* IMAGE */}

                <div className="relative h-60 sm:h-72 overflow-hidden">

                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                  />

                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-amber-600">

                    {pkg.category}

                  </div>

                </div>

                {/* CONTENT */}

                <div className="p-5 md:p-7 flex flex-col flex-grow">

                  <div className="flex items-center justify-between mb-5">

                    <span className="text-[10px] md:text-xs font-black bg-amber-50 text-amber-700 px-3 py-2 rounded-xl">

                      <Clock className="inline w-3 h-3 mr-1" />

                      {pkg.days}

                    </span>

                    <div className="flex items-center text-sm font-black">

                      <Star className="w-4 h-4 fill-current text-orange-500 mr-1" />

                      {pkg.rating}

                    </div>

                  </div>

                  <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4">

                    {pkg.name}

                  </h3>

                  <div className="flex items-center text-slate-500 text-sm mb-6">

                    <MapPin className="w-4 h-4 mr-2" />

                    {pkg.location}

                  </div>

                  {/* FEATURES */}

                  <div className="grid grid-cols-3 gap-2 md:gap-3 mb-8">

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <Hotel className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-500">

                        Resort

                      </p>

                    </div>

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <Utensils className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-500">

                        Meals

                      </p>

                    </div>

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <ShieldCheck className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] md:text-[10px] font-black uppercase text-slate-500">

                        Guide

                      </p>

                    </div>

                  </div>

                  {/* PRICE */}

                  <div className="flex items-center justify-between border-t border-dashed pt-6 mt-auto">

                    <div>

                      <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">

                        Starting From

                      </p>

                      <h4 className="text-2xl md:text-3xl font-black text-slate-900">

                        ₹{pkg.price}

                      </h4>

                    </div>

                    {/* WORKING BUTTON */}

                    <button
                      onClick={() => {
                        setSelectedTrip(pkg);
                        setShowBookingPage(true);
                      }}
                      className="bg-amber-500 text-white p-4 rounded-2xl hover:bg-black transition-all"
                    >

                      <ArrowRight className="w-5 h-5" />

                    </button>

                  </div>

                </div>

              </motion.div>

            ))}

          </AnimatePresence>

        </div>

      </section>

      {/* ================= EXPERIENCES ================= */}

      <section className="py-20 md:py-28 bg-white">

        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-14">

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">

              Bali
              <span className="text-amber-500">
                {" "}
                Experiences
              </span>

            </h2>

            <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">

              Discover magical experiences across the island paradise.

            </p>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

            {experiences.map((item, i) => (

              <div
                key={i}
                className="group relative rounded-[2rem] overflow-hidden h-60 md:h-80"
              >

                <img
                  src={item.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  alt=""
                />

                <div className="absolute inset-0 bg-black/40" />

                <div className="absolute bottom-5 left-5 text-white">

                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl w-fit mb-4">

                    {item.icon}

                  </div>

                  <h3 className="text-lg md:text-2xl font-black">

                    {item.title}

                  </h3>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= FAQ ================= */}

      <section className="py-20 md:py-28 bg-white">

        <div className="max-w-4xl mx-auto px-4">

          <div className="text-center mb-14">

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">

              Common Questions

            </h2>

            <p className="text-slate-500 text-sm md:text-base">

              Everything you need before your Bali trip.

            </p>

          </div>

          <div className="space-y-4">

            {faqs.map((faq, i) => (

              <div
                key={i}
                className="bg-[#fdfaf5] rounded-[2rem] border border-slate-100 overflow-hidden"
              >

                <button
                  onClick={() =>
                    setOpenFaq(
                      openFaq === i ? null : i
                    )
                  }
                  className="w-full flex items-center justify-between p-5 md:p-7 text-left"
                >

                  <span className="font-black text-slate-900 pr-4 text-sm md:text-lg">

                    {faq.q}

                  </span>

                  <ChevronDown
                    className={`transition ${
                      openFaq === i
                        ? "rotate-180"
                        : ""
                    }`}
                  />

                </button>

                <AnimatePresence>

                  {openFaq === i && (

                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      className="px-5 md:px-7 pb-5 md:pb-7"
                    >

                      <p className="text-slate-500 border-t pt-5 text-sm md:text-base">

                        {faq.a}

                      </p>

                    </motion.div>

                  )}

                </AnimatePresence>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= BOOKING PAGE ================= */}

      {showBookingPage && selectedTrip && (

        <div className="fixed inset-0 z-50 bg-white overflow-y-auto">

          {/* HEADER */}

          <div className="sticky top-0 bg-white border-b border-slate-200 z-20">

            <div className="max-w-7xl mx-auto px-4 py-5 flex items-center gap-4">

              <button
                onClick={() => {
                  setShowBookingPage(false);
                  setSelectedTrip(null);
                }}
                className="w-12 h-12 rounded-full bg-slate-100 hover:bg-amber-500 hover:text-white flex items-center justify-center transition-all duration-300"
              >

                <ArrowLeft size={20} />

              </button>

              <div>

                <h2 className="text-2xl font-black text-slate-900">

                  Customize Your Bali Trip

                </h2>

                <p className="text-slate-500 text-sm">

                  Fill your travel details

                </p>

              </div>

            </div>

          </div>

          {/* CONTENT */}

          <div className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-12">

            {/* LEFT */}

            <div>

              <img
                src={selectedTrip.image}
                alt={selectedTrip.name}
                className="w-full h-[350px] object-cover rounded-[2rem]"
              />

              <div className="mt-8">

                <span className="bg-amber-500 text-white text-xs font-black uppercase px-4 py-2 rounded-full">

                  {selectedTrip.category}

                </span>

                <h1 className="text-5xl font-black text-slate-900 mt-5">

                  {selectedTrip.name}

                </h1>

                <p className="uppercase tracking-[0.2em] text-slate-400 text-sm mt-4">

                  {selectedTrip.days}

                </p>

                <p className="text-slate-600 leading-relaxed mt-6">

                  {selectedTrip.details}

                </p>

                <div className="mt-10 text-5xl font-black text-amber-500">

                  ₹{selectedTrip.price}

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="bg-slate-50 rounded-[2rem] p-8 h-fit">

              <h2 className="text-3xl font-black text-slate-900">

                Booking Form

              </h2>

              <div className="grid gap-5 mt-8">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                />

                <input
                  type="date"
                  className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                />

                <textarea
                  rows="5"
                  placeholder="Special Requirements..."
                  className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-amber-500"
                ></textarea>

                <button className="bg-slate-900 hover:bg-amber-500 text-white py-5 rounded-2xl font-black uppercase tracking-wider transition-all duration-300">

                  Confirm Booking

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* ================= CTA ================= */}

      <section className="py-20 md:py-28 px-4">

        <div className="max-w-6xl mx-auto relative rounded-[3rem] overflow-hidden">

          <img
            src="/000101.jpg"
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />

          <div className="absolute inset-0 bg-black/70" />

          <div className="relative z-10 py-20 md:py-28 px-6 text-center">

            <Heart className="w-12 h-12 md:w-14 md:h-14 text-amber-400 mx-auto mb-8" />

            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 uppercase tracking-tight leading-tight">

              Gateway To Paradise

            </h2>

            <p className="text-white/70 max-w-2xl mx-auto mb-10 text-sm md:text-lg">

              Plan your dream Bali vacation with luxury resorts,
              tropical beaches and unforgettable experiences.

            </p>

            <button
              className="bg-amber-500 hover:bg-white hover:text-amber-600 text-white px-10 md:px-12 py-4 md:py-5 rounded-2xl font-black text-base md:text-lg transition-all"
            >

              Start Planning

            </button>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Bali;