import React, { useState, useEffect } from "react";

import {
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
  Globe,
  Sparkles,
  MapPin,
  Sun,
  Music,
  HeartHandshake,
  Palmtree,
  Heart,
  ShipWheel,
  Mountain,
  Coffee,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

const Thailand = () => {

  // =================================================
  // STATES
  // =================================================

  const [activeFilter, setActiveFilter] =
    useState("All");

  const [openFaq, setOpenFaq] =
    useState(null);

  const [selectedTrip, setSelectedTrip] =
    useState(null);

  const [showBookingPage, setShowBookingPage] =
    useState(false);

  // =================================================
  // SCROLL LOCK
  // =================================================

  useEffect(() => {
    if (showBookingPage) {
      document.body.style.overflow =
        "hidden";
    } else {
      document.body.style.overflow =
        "auto";
    }

    return () => {
      document.body.style.overflow =
        "auto";
    };
  }, [showBookingPage]);

  // =================================================
  // PACKAGES
  // =================================================

  const packages = [
    {
      id: 1,
      name: "Phuket & Krabi Escape",
      days: "6D / 5N",
      price: "45,000",
      rating: 4.9,
      category: "Beach",
      location: "Phuket",
      image:
        "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&w=1200",
      details:
        "Luxury island hopping, crystal clear waters, beach clubs, and tropical adventures.",
    },

    {
      id: 2,
      name: "Bangkok City Lights",
      days: "5D / 4N",
      price: "38,000",
      rating: 4.7,
      category: "City",
      location: "Bangkok",
      image:
        "https://images.unsplash.com/photo-1504609770352-25034982676e?auto=format&fit=crop&w=1200",
      details:
        "Explore Bangkok nightlife, floating markets, luxury malls, and rooftop cafes.",
    },

    {
      id: 3,
      name: "Chiang Mai Retreat",
      days: "4D / 3N",
      price: "32,000",
      rating: 4.8,
      category: "Culture",
      location: "Chiang Mai",
      image:
        "https://images.unsplash.com/photo-1598970605070-a38a6ccd3a2d?auto=format&fit=crop&w=1200",
      details:
        "Temples, mountain vibes, local culture, elephant sanctuaries, and peaceful escapes.",
    },

    {
      id: 4,
      name: "Full Moon Party",
      days: "5D / 4N",
      price: "42,000",
      rating: 4.9,
      category: "Nightlife",
      location: "Koh Phangan",
      image:
        "https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200",
      details:
        "Beach parties, neon nights, DJs, island hopping, and unforgettable nightlife.",
    },

    {
      id: 5,
      name: "Phi Phi Luxury Stay",
      days: "7D / 6N",
      price: "85,000",
      rating: 5.0,
      category: "Luxury",
      location: "Phi Phi",
      image:
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200",
      details:
        "Private villas, luxury resorts, sunset cruises, and premium island experiences.",
    },

    {
      id: 6,
      name: "Koh Samui Adventure",
      days: "5D / 4N",
      price: "52,000",
      rating: 4.8,
      category: "Adventure",
      location: "Koh Samui",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200",
      details:
        "Adventure sports, jet skiing, beaches, waterfalls, and island exploration.",
    },
  ];

  // =================================================
  // FAQ
  // =================================================

  const faqs = [
    {
      q: "Thailand visit karne ka best time?",
      a: "November se April Thailand travel ke liye best season mana jata hai.",
    },

    {
      q: "Indian citizens ko visa chahiye?",
      a: "Indian travelers ke liye Visa on Arrival available hota hai.",
    },

    {
      q: "Thailand honeymoon ke liye accha hai?",
      a: "Haan, Thailand beaches aur luxury resorts honeymoon ke liye perfect hain.",
    },

    {
      q: "Veg food milta hai?",
      a: "Bangkok aur Phuket mein Indian aur veg restaurants easily available hain.",
    },
  ];

  // =================================================
  // FILTER
  // =================================================

  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter(
          (pkg) =>
            pkg.category === activeFilter
        );

  // =================================================
  // RETURN
  // =================================================

  return (
    <div className="bg-[#f8fafc] min-h-screen overflow-hidden">

      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

      <section className="relative h-[85vh] md:h-screen flex items-center justify-center overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110"
        >
          <source
            src="/59303-492700405_medium.mp4"
            type="video/mp4"
          />
        </video>

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/60 pointer-events-none"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/80 pointer-events-none"></div>

        {/* CONTENT */}

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
          >

            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md text-white px-5 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-black mb-6">

              <Sun className="w-4 h-4 text-yellow-300" />

              Land Of Smiles

            </span>

            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black text-white tracking-tight leading-none">

              THAI
              <span className="text-emerald-400">
                LAND
              </span>

            </h1>

            <p className="text-white/80 text-sm sm:text-base md:text-xl leading-relaxed max-w-2xl mx-auto mt-6">

              Exotic islands, luxury resorts,
              nightlife and tropical adventures.

            </p>

          </motion.div>
        </div>
      </section>

      {/* ================================================= */}
      {/* QUICK INFO */}
      {/* ================================================= */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 md:-mt-24">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">

          {[
            {
              label: "Visa",
              val: "VoA Available",
              icon: (
                <Plane className="w-5 h-5 text-emerald-500" />
              ),
            },

            {
              label: "Currency",
              val: "Thai Baht",
              icon: (
                <Globe className="w-5 h-5 text-emerald-500" />
              ),
            },

            {
              label: "Best Time",
              val: "Nov - April",
              icon: (
                <Compass className="w-5 h-5 text-emerald-500" />
              ),
            },

            {
              label: "Vibe",
              val: "Tropical",
              icon: (
                <Waves className="w-5 h-5 text-emerald-500" />
              ),
            },
          ].map((item, i) => (

            <motion.div
              key={i}
              whileHover={{
                y: -5,
              }}
              className="bg-white rounded-3xl p-5 shadow-xl border border-slate-100"
            >

              <div className="bg-emerald-50 w-fit p-3 rounded-2xl mb-4">

                {item.icon}

              </div>

              <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">

                {item.label}

              </p>

              <h4 className="text-slate-900 text-lg font-black">

                {item.val}

              </h4>

            </motion.div>
          ))}
        </div>

        {/* ================================================= */}
        {/* FILTER */}
        {/* ================================================= */}

        <section className="pb-16">

          <div className="flex flex-wrap justify-center gap-3">

            {[
              "All",
              "Beach",
              "City",
              "Culture",
              "Nightlife",
              "Luxury",
              "Adventure",
            ].map((tab) => (

              <button
                key={tab}
                onClick={() =>
                  setActiveFilter(tab)
                }
                className={`px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer active:scale-95 ${
                  activeFilter === tab
                    ? "bg-emerald-600 text-white shadow-xl scale-105"
                    : "bg-white border border-slate-100 text-slate-500 hover:bg-emerald-50 hover:scale-105"
                }`}
              >

                {tab}

              </button>
            ))}
          </div>
        </section>

        {/* ================================================= */}
        {/* PACKAGE GRID */}
        {/* ================================================= */}

        <section className="pb-24">

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {filteredPackages.map((pkg) => (

              <div
                key={pkg.id}
                className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col"
              >

                {/* IMAGE */}

                <div className="relative h-64 overflow-hidden">

                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-emerald-600">

                    {pkg.category}

                  </div>
                </div>

                {/* BODY */}

                <div className="p-6 flex flex-col flex-grow">

                  <div className="flex items-center justify-between mb-5">

                    <span className="text-[10px] font-black bg-emerald-50 text-emerald-700 px-3 py-2 rounded-xl">

                      <Clock className="inline w-3 h-3 mr-1" />

                      {pkg.days}

                    </span>

                    <div className="flex items-center text-sm font-black">

                      <Star className="w-4 h-4 fill-current text-yellow-500 mr-1" />

                      {pkg.rating}

                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 mb-4">

                    {pkg.name}

                  </h3>

                  <div className="flex items-center text-slate-500 text-sm mb-6">

                    <MapPin className="w-4 h-4 mr-2" />

                    {pkg.location}

                  </div>

                  {/* FEATURES */}

                  <div className="grid grid-cols-3 gap-3 mb-8">

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <Hotel className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] font-black uppercase text-slate-500">

                        Stay

                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <Utensils className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] font-black uppercase text-slate-500">

                        Meals

                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <ShieldCheck className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] font-black uppercase text-slate-500">

                        Visa

                      </p>
                    </div>
                  </div>

                  {/* PRICE */}

                  <div className="flex items-center justify-between border-t border-dashed pt-6 mt-auto">

                    <div>

                      <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">

                        Starting From

                      </p>

                      <h4 className="text-3xl font-black text-slate-900">

                        ₹{pkg.price}

                      </h4>

                    </div>

                    <button
                      onClick={() => {
                        setSelectedTrip(pkg);
                        setShowBookingPage(true);
                      }}
                      className="relative z-10 bg-emerald-600 text-white p-4 rounded-2xl hover:bg-black transition-all duration-300 hover:scale-110 active:scale-90 cursor-pointer"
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

        <section className="pb-24 max-w-4xl mx-auto">

          <div className="text-center mb-14">

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">

              Common Questions

            </h2>

            <p className="text-slate-500">

              Everything before your Thailand trip.

            </p>
          </div>

          <div className="space-y-5">

            {faqs.map((faq, i) => (

              <div
                key={i}
                className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm"
              >

                <button
                  onClick={() =>
                    setOpenFaq(
                      openFaq === i
                        ? null
                        : i
                    )
                  }
                  className="w-full flex items-center justify-between p-5 text-left"
                >

                  <span className="font-black text-slate-900 pr-4">

                    {faq.q}

                  </span>

                  <ChevronDown
                    className={`transition duration-300 ${
                      openFaq === i
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </button>

                {openFaq === i && (

                  <div className="px-5 pb-5">

                    <p className="text-slate-500 border-t pt-5">

                      {faq.a}

                    </p>

                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ================================================= */}
      {/* BOOKING PAGE */}
      {/* ================================================= */}

      <AnimatePresence>

        {showBookingPage &&
          selectedTrip && (

            <motion.div
              initial={{
                opacity: 0,
                y: 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: 50,
              }}
              transition={{
                duration: 0.4,
              }}
              className="fixed inset-0 z-50 bg-white overflow-y-auto"
            >

              {/* HEADER */}

              <div className="sticky top-0 bg-white border-b border-slate-200 z-20">

                <div className="max-w-7xl mx-auto px-4 py-5 flex items-center gap-4">

                  <button
                    onClick={() => {
                      setShowBookingPage(false);
                      setSelectedTrip(null);
                    }}
                    className="w-12 h-12 rounded-full bg-slate-100 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-all duration-300 hover:rotate-[-10deg] active:scale-90"
                  >

                    <ArrowLeft size={20} />

                  </button>

                  <div>

                    <h2 className="text-2xl font-black text-slate-900">

                      Customize Your Thailand Trip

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

                    <span className="bg-emerald-500 text-white text-xs font-black uppercase px-4 py-2 rounded-full">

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

                    <div className="mt-10 text-5xl font-black text-emerald-500">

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
                      className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500"
                    />

                    <input
                      type="email"
                      placeholder="Email Address"
                      className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500"
                    />

                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500"
                    />

                    <input
                      type="date"
                      className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500"
                    />

                    <textarea
                      rows="5"
                      placeholder="Special Requirements..."
                      className="border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500"
                    ></textarea>

                    <button className="bg-slate-900 hover:bg-emerald-500 text-white py-5 rounded-2xl font-black uppercase tracking-wider transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-xl cursor-pointer">

                      Confirm Booking

                    </button>

                  </div>
                </div>
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
};

export default Thailand;