import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ArrowRight,
  ArrowLeft,
  Globe,
  ShieldCheck,
  ChevronDown,
  Clock,
  Camera,
  Plane,
  Utensils,
  Waves,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const Singapore = () => {
  const [activeFilter, setActiveFilter] =
    useState("All");

  const [openFaq, setOpenFaq] =
    useState(null);

  const [expandedId, setExpandedId] =
    useState(null);

  const [selectedTrip, setSelectedTrip] =
    useState(null);

  const [showBookingPage, setShowBookingPage] =
    useState(false);

  const [bookingData, setBookingData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      travelDate: "",
      message: "",
    });

  // =========================================
  // PREVENT DOUBLE SUBMIT
  // =========================================

  const isSubmitting = useRef(false);

  // =========================================
  // BODY SCROLL LOCK
  // =========================================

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

  // =========================================
  // HANDLE INPUT
  // =========================================

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================================
  // HANDLE BOOKING
  // =========================================

  const handleBooking = async (e) => {
    e.preventDefault();

    if (isSubmitting.current) return;

    if (
      !bookingData.fullName ||
      !bookingData.email ||
      !bookingData.phone ||
      !bookingData.travelDate
    ) {
      alert(
        "Please fill all required fields"
      );
      return;
    }

    isSubmitting.current = true;

    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            ...bookingData,

            tripName:
              selectedTrip.name,

            tripPrice:
              selectedTrip.price,

            tripLocation:
              selectedTrip.category,
          }),
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch (err) {
        data = {};
      }

      if (response.ok) {
        alert(
          "Booking Submitted Successfully!"
        );

        setBookingData({
          fullName: "",
          email: "",
          phone: "",
          travelDate: "",
          message: "",
        });

        setShowBookingPage(false);

        setSelectedTrip(null);
      } else {
        alert(
          data.message ||
          "Booking Failed"
        );
      }
    } catch (error) {
      console.log(
        "Booking Error:",
        error
      );

      alert("Server Error");
    } finally {
      isSubmitting.current = false;
    }
  };


  const packages = [
    {
      id: 1,
      name: "Gardens by the Bay & Marina",
      days: "4 Days / 3 Nights",
      price: "45,000",
      rating: 4.9,
      category: "Nature",
      img: "https://images.unsplash.com/photo-1506351466499-1c4e78927397?q=80&w=1000&auto=format&fit=crop",
      description: "Step into the iconic futuristic cloud forests, floral domes, and experience the dazzling evening light shows.",
      includes: ["Supertree Canopy Access", "Flower Dome Entry Tickets", "Premium Hotel Stay"]
    },
    {
      id: 2,
      name: "Sentosa Island Adventure",
      days: "5 Days / 4 Nights",
      price: "52,000",
      rating: 4.8,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=1000&auto=format&fit=crop",
      description: "Full family entertainment zone filled with premium cable cars, sandy beaches, and thrilling adventure multi-rides.",
      includes: ["Cable Car Sky Pass", "Siloso Beach Resorts", "Adventure Waterpark Access"]
    },
    {
      id: 3,
      name: "Marina Bay Luxury Suite",
      days: "3 Days / 2 Nights",
      price: "65,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1549413203-049830c005f5?q=80&w=1000&auto=format&fit=crop",
      description: "Indulge in 5-star skyscraper suites featuring world-famous infinity pool access and premium fine-dining spaces.",
      includes: ["5-Star Skyscraper Suite", "Infinity Pool Passes", "Champagne Breakfast Buffet"]
    },
    {
      id: 4,
      name: "Universal Studios Escape",
      days: "4 Days / 3 Nights",
      price: "58,000",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1526481280695-3c4691b7c1d4?q=80&w=1000&auto=format&fit=crop",
      description: "Go behind the screen and experience cutting-edge rides, shows, and iconic sets based on blockbuster films.",
      includes: ["USS 1-Day Pass Express", "Theme Park Food Coupons", "Sentosa Express Transfers"]
    },
    {
      id: 5,
      name: "Singapore Flyer Experience",
      days: "3 Days / 2 Nights",
      price: "42,000",
      rating: 4.7,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1496939376851-89342e90adcd?q=80&w=1000&auto=format&fit=crop",
      description: "Witness panoramic views encompassing the entire city skyline from your private glass flight capsule.",
      includes: ["Premium Capsule Tickets", "Sunset Cocktail Service", "Downtown Boutique Stay"]
    },
    {
      id: 6,
      name: "Little India Food Tour",
      days: "2 Days / 1 Night",
      price: "32,000",
      rating: 4.8,
      category: "Nature",
      img: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?q=80&w=1000&auto=format&fit=crop",
      description: "Explore the incredible cultural colors and deep rich culinary history of spice markets and old heritage food trails.",
      includes: ["Guided Gastronomy Walk", "Michelin Hawker Vouchers", "Heritage Hotel Stay"]
    },
    {
      id: 7,
      name: "Night Safari Wildlife",
      days: "4 Days / 3 Nights",
      price: "49,000",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop",
      description: "Witness hundreds of nocturnal animals in their natural settings across custom simulated geographical zones.",
      includes: ["Priority Guided Tram Ride", "Creatures of Night Show", "Hotel Return Shuttle"]
    },
    {
      id: 8,
      name: "Luxury Orchard Road Stay",
      days: "5 Days / 4 Nights",
      price: "75,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1000&auto=format&fit=crop",
      description: "The ultimate shopping paradise stay surrounded by international fashion houses, premium lounges, and day spas.",
      includes: ["Grand Deluxe Suite Stay", "Personal Shopper Access", "Luxury Spa Credits"]
    },
  ];

  const faqs = [
    {
      q: "Indian citizens ke liye Singapore visa ka kya process hai?",
      a: "Indian passport holders ko Singapore ke liye pre-entry visa apply karna hota hai. Ye usually authorized agents ke through 3-5 working days mein ho jata hai.",
    },
    {
      q: "Singapore visit karne ka sabse accha samay kaunsa hai?",
      a: "February se April ke beech ka weather sabse pleasant aur dry hota hai.",
    },
    {
      q: "Kya Singapore mein public transport convenient hai?",
      a: "Singapore ka MRT aur bus network duniya ke best transport systems mein se ek hai.",
    },
    {
      q: "Singapore expensive destination hai kya?",
      a: "Luxury destination hone ke bawajood budget travelers ke liye bhi affordable food aur transport options available hain.",
    },
  ];

  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter((pkg) => pkg.category === activeFilter);

  const toggleCardExpansion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen overflow-x-hidden font-sans selection:bg-emerald-800 selection:text-white">

      {/* HERO SECTION */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        {/* VIDEO */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110 brightness-[0.55]"
        >
          <source
            src="/24603-344986224_medium.mp4"
            type="video/mp4"
          />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] via-transparent to-black/50"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="inline-block px-5 py-2 rounded-full bg-emerald-500/20 border border-emerald-300/20 text-emerald-300 text-[10px] md:text-xs uppercase tracking-[0.3em] font-black mb-6 backdrop-blur-xl">
              The Lion City
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-none mb-6">
              SINGA
              <span className="text-emerald-400">
                PORE
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light italic">
              Futuristic skylines, luxury lifestyle, tropical vibes, and unforgettable adventures.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-20 -mt-10 md:-mt-16">

        {/* QUICK INFO */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {[
            {
              label: "Visa",
              val: "Easy Process",
              icon: <Plane className="w-5 h-5 text-emerald-600" />,
            },
            {
              label: "Currency",
              val: "Singapore Dollar",
              icon: <Globe className="w-5 h-5 text-emerald-600" />,
            },
            {
              label: "Safety",
              val: "Top Rated",
              icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
            },
            {
              label: "Lifestyle",
              val: "Luxury",
              icon: <Sparkles className="w-5 h-5 text-emerald-600" />,
            },
          ].map((item, i) => (
            <motion.div
              whileHover={{ y: -5 }}
              key={i}
              className="bg-white rounded-3xl p-5 md:p-6 shadow-xl border border-slate-100 flex gap-4 items-center"
            >
              <div className="bg-emerald-50 p-3 rounded-2xl">
                {item.icon}
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">
                  {item.label}
                </p>
                <h3 className="font-black text-slate-800 text-sm md:text-base">
                  {item.val}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap justify-center gap-3 mb-14 overflow-x-auto pb-2 scrollbar-none">
          {["All", "Nature", "Adventure", "Luxury"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-6 py-3 rounded-2xl text-[11px] uppercase tracking-widest font-black transition-all ${activeFilter === tab
                  ? "bg-emerald-800 text-white shadow-lg scale-105"
                  : "bg-white text-slate-500 border border-slate-100 hover:bg-emerald-50"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* PACKAGES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => {
              const isExpanded = expandedId === pkg.id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={!isExpanded ? { y: -8 } : {}}
                  key={pkg.id}
                  className={`group bg-white rounded-[2.5rem] overflow-hidden transition-all duration-300 flex flex-col ${isExpanded ? "ring-2 ring-emerald-600 shadow-2xl scale-[1.01]" : "border border-slate-100 shadow-sm hover:shadow-2xl"
                    }`}
                >
                  <div className="h-64 overflow-hidden relative">
                    <img
                      src={pkg.img}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-xl px-4 py-2 rounded-2xl text-[10px] uppercase tracking-widest font-black text-emerald-700">
                      {pkg.category}
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-5">
                      <div className="bg-emerald-50 px-4 py-2 rounded-xl text-[10px] md:text-xs font-black text-emerald-700 uppercase tracking-wider">
                        <Clock className="inline w-3.5 h-3.5 mr-1" />
                        {pkg.days}
                      </div>

                      <div className="flex items-center text-sm font-black text-slate-800">
                        <Star className="w-4 h-4 text-emerald-500 fill-current mr-1" />
                        {pkg.rating.toFixed(1)}
                      </div>
                    </div>

                    <h3 className="text-xl font-black text-slate-900 mb-4 leading-tight group-hover:text-emerald-700 transition-colors">
                      {pkg.name}
                    </h3>

                    {/* Smooth Expandable Content Section */}
                    <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100 my-4" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-100/70 space-y-4">
                          <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{pkg.description}</p>
                          <div className="space-y-2">
                            {pkg.includes.map((inc, i) => (
                              <div key={i} className="flex items-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-wider">
                                <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
                                {inc}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions panel */}
                    <div className="mt-auto pt-6 border-t border-dashed border-slate-100 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">
                            Starting At
                          </p>
                          <h4 className="text-2xl font-black text-slate-900">
                            ₹{pkg.price}
                          </h4>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedTrip({
                              ...pkg,
                              image: pkg.img,
                              details: pkg.description,
                            });

                            setShowBookingPage(true);
                          }}
                          className="bg-emerald-800 hover:bg-black transition-all text-white p-4 rounded-2xl"
                        >
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* EXPERIENCE SECTION */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <p className="text-emerald-600 text-xs uppercase tracking-[0.3em] font-black mb-4">
              Must Visit
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              Singapore Experiences
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              {
                title: "Marina Bay Sands",
                desc: "Luxury skyline views and world-class nightlife.",
                img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1000&auto=format&fit=crop",
              },
              {
                title: "Gardens By The Bay",
                desc: "Futuristic supertrees and magical gardens.",
                img: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?q=80&w=1000&auto=format&fit=crop",
              },
              {
                title: "Sentosa Beaches",
                desc: "Tropical vibes with beachside adventures.",
                img: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1000&auto=format&fit=crop",
              },
            ].map((item, i) => (
              <motion.div
                whileHover={{ y: -8 }}
                key={i}
                className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-lg"
              >
                <div className="h-72 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-black text-slate-900 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* HIGHLIGHTS */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Jewel Changi",
              desc: "The world's tallest indoor waterfall experience.",
              icon: <Waves className="w-6 h-6" />,
            },
            {
              title: "Street Food",
              desc: "Taste Michelin-star hawker food across Singapore.",
              icon: <Utensils className="w-6 h-6" />,
            },
            {
              title: "Skyline Views",
              desc: "Enjoy breathtaking Marina Bay skyline nights.",
              icon: <Camera className="w-6 h-6" />,
            },
          ].map((item, i) => (
            <motion.div
              whileHover={{ scale: 1.02 }}
              key={i}
              className="bg-slate-900 text-white rounded-[2.5rem] p-10 shadow-xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center mb-8">
                {item.icon}
              </div>

              <h3 className="text-2xl font-black mb-4">
                {item.title}
              </h3>

              <p className="text-slate-400 leading-relaxed text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* FOOD SECTION */}
        <div className="mt-32 bg-white rounded-[3rem] p-8 md:p-14 shadow-xl border border-slate-100">
          <div className="text-center mb-14">
            <p className="text-emerald-600 text-xs uppercase tracking-[0.3em] font-black mb-4">
              Food Paradise
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900">
              Taste Singapore
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Chilli Crab",
                img: "https://images.unsplash.com/photo-1559847844-d721426d6edc?q=80&w=1000&auto=format&fit=crop",
              },
              {
                name: "Chicken Rice",
                img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1000&auto=format&fit=crop",
              },
              {
                name: "Laksa",
                img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=1000&auto=format&fit=crop",
              },
            ].map((food, i) => (
              <motion.div
                whileHover={{ scale: 1.02 }}
                key={i}
                className="group rounded-[2rem] overflow-hidden"
              >
                <div className="h-80 overflow-hidden relative rounded-[2rem]">
                  <img
                    src={food.img}
                    alt={food.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                    <h3 className="text-white text-2xl font-black">
                      {food.name}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
              Travel Guide
            </h2>
            <p className="text-slate-500">
              Everything you need to know before your trip.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full p-6 md:p-8 flex items-center justify-between text-left hover:bg-slate-50 transition-all"
                >
                  <span className="font-black text-slate-800 md:text-lg pr-4">
                    {faq.q}
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 text-emerald-700 transition-transform duration-500 ${openFaq === index ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 md:px-8 pb-6"
                    >
                      <p className="text-slate-500 leading-relaxed border-t border-slate-100 pt-6">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* BOOKING MODAL */}
        {showBookingPage && selectedTrip && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
            <div className="bg-white w-full max-w-4xl rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl overflow-hidden relative border border-slate-100 max-h-[95vh] overflow-y-auto">

              {/* HEADER */}
              <div className="bg-white border-b border-slate-100 px-4 sm:px-5 py-3 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setShowBookingPage(false);
                      setSelectedTrip(null);
                    }}
                    className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all"
                  >
                    <ArrowLeft size={16} />
                  </button>

                  <div>
                    <h2 className="text-lg font-black text-slate-900">
                      Customize Your Trip
                    </h2>

                    <p className="text-slate-400 text-xs">
                      Quick single step layout
                    </p>
                  </div>
                </div>

                <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-black uppercase px-3 py-1 rounded-lg">
                  {selectedTrip.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-4 sm:p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">

                {/* LEFT */}
                <div className="md:col-span-5">
                  <div className="relative h-44 rounded-2xl overflow-hidden shadow-sm">
                    <img
                      src={selectedTrip.image}
                      alt={selectedTrip.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="mt-4">
                    <h1 className="text-2xl font-black text-slate-900">
                      {selectedTrip.name}
                    </h1>

                    <p className="uppercase tracking-widest text-emerald-600 text-[10px] font-black mt-1">
                      {selectedTrip.days}
                    </p>

                    <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                      {selectedTrip.details}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 mt-5">
                    <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">
                      Price Value
                    </span>

                    <div className="text-3xl font-black text-slate-950">
                      ₹{selectedTrip.price}
                    </div>
                  </div>
                </div>

                {/* RIGHT FORM */}
                <form
                  onSubmit={handleBooking}
                  className="md:col-span-7 bg-slate-50 rounded-xl p-4 border border-slate-100"
                >
                  <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-4">
                    Booking Details
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={bookingData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={bookingData.email}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>

                    <div>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={bookingData.phone}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <input
                        type="date"
                        name="travelDate"
                        value={bookingData.travelDate}
                        onChange={handleChange}
                        required
                        className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <textarea
                        rows="3"
                        name="message"
                        placeholder="Special Requirements (Optional)..."
                        value={bookingData.message}
                        onChange={handleChange}
                        className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-emerald-500 text-sm resize-none"
                      ></textarea>
                    </div>

                    <div className="sm:col-span-2 mt-1">
                      <button
                        type="submit"
                        className="w-full bg-slate-900 hover:bg-emerald-600 text-white py-3 rounded-lg font-black text-xs uppercase tracking-wider transition-all duration-300"
                      >
                        Confirm Booking
                      </button>
                    </div>

                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Singapore;