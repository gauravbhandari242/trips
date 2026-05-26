import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Star,
  ArrowRight,
  ArrowLeft,
  Mountain,
  Camera,
  Coffee,
  ShieldCheck,
  Zap,
  ChevronDown,
  CheckCircle2,
  ShoppingBag,
  Sun,
  Music,
  Crown,
  Landmark,
  UtensilsCrossed,
} from "lucide-react";

const Rajasthan = () => {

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

  const videoRef = useRef(null);

  const [bookingData, setBookingData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      travelDate: "",
      message: "",
    });

  const isSubmitting = useRef(false);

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

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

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
  // Expanded Packages Array with 6 unique premium cards
  const packages = [
    {
      id: 1,
      name: "Jaipur - The Pink City Tour",
      days: "3 Days / 2 Nights",
      price: "9,900",
      rating: 4.8,
      category: "Heritage",
      img: "https://images.unsplash.com/photo-1599661046289-e31897c93e14?q=80&w=1000&auto=format&fit=crop",
      description: "Walk down the architectural wonders of the Kachwaha clan. Witness cosmic instruments, giant fort gateways, and pink sandstone facades.",
      includes: ["Amer Fort Jeep Ride", "City Palace Access Tickets", "Local Chokhi Dhani Dinner Entry"]
    },
    {
      id: 2,
      name: "Jaisalmer Desert Safari",
      days: "4 Days / 3 Nights",
      price: "12,500",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1509216243277-5079993cd9c6?q=80&w=1000&auto=format&fit=crop",
      description: "Venture deep into the Thar desert ecosystem. Sleep under clear star constellations and traverse pristine golden sand dunes.",
      includes: ["Sam Dunes Camel Trek", "Luxury Swiss Tent Overnights", "Live Kalbeliya Performance"]
    },
    {
      id: 3,
      name: "Udaipur Royal Lakeside Stay",
      days: "5 Days / 4 Nights",
      price: "24,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1590050752117-23a9d7fc240c?q=80&w=1000&auto=format&fit=crop",
      description: "Experience Mewar's unmatched imperial grandness. Relax at lake-facing luxury palaces surrounded by the scenic Aravalli ranges.",
      includes: ["Private Lake Pichola Cruise", "Palace Museum Guided Walk", "Vintage Car Fleet Session"]
    },
    {
      id: 4,
      name: "Jodhpur Blue City Heritage Walk",
      days: "3 Days / 2 Nights",
      price: "11,200",
      rating: 4.7,
      category: "Heritage",
      img: "https://images.unsplash.com/photo-1562184552-997c461abbe6?q=80&w=1000&auto=format&fit=crop",
      description: "Explore the historic Brahmin lanes painted in iconic indigo hues. Climb the mighty Mehrangarh Fort towering above the vast Thar sands.",
      includes: ["Mehrangarh Guided Audio Tour", "Jaswant Thada Entry Pass", "Traditional Jodhpuri Pyaaz Kachori Crawl"]
    },
    {
      id: 5,
      name: "Ranthambore Tiger Safari Trails",
      days: "4 Days / 3 Nights",
      price: "16,800",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?q=80&w=1000&auto=format&fit=crop",
      description: "Track the royal Bengal Tiger in its ancient natural habitat. Explore dense deciduous dry forests mixed with deep medieval ruins.",
      includes: ["2 Exclusive Open-Gypsy Safaris", "Forest Department Naturalist Guide", "Eco-Luxury Wildlife Resort Stay"]
    },
    {
      id: 6,
      name: "Pushkar Oasis & Hot Air Ballooning",
      days: "5 Days / 4 Nights",
      price: "29,500",
      rating: 4.8,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1000&auto=format&fit=crop",
      description: "Witness the historic holy lake from thousands of feet above. Enjoy luxury glamping camps during the vibrant traditional valley evenings.",
      includes: ["Sunrise Hot Air Balloon Flight", "VVIP Brahma Temple Access", "Premium Glamping Tent with Private Lounge"]
    }
  ];

  const faqs = [
    {
      q: "Rajasthan ghumne ke liye best mahine kaunse hain?",
      a: "October se March tak ka samay best hai kyunki mausam suhana rehta hai. Garmiyon (April-June) mein yahan kaafi zyada temperature hota hai."
    },
    {
      q: "Kya desert camping safe hai?",
      a: "Ji haan, Jaisalmer aur Sam Sand Dunes mein organized camping kaafi safe hai. Wahan local folk dance aur dinner ka setup bhi hota hai."
    },
    {
      q: "Kon-kon se sheher cover karne chahiye?",
      a: "Agar aapke paas 7-10 din hain, toh Jaipur, Jodhpur, Jaisalmer aur Udaipur ka circuit sabse best hai."
    }
  ];

  const filteredPackages = activeFilter === "All" ? packages : packages.filter(pkg => pkg.category === activeFilter);

  const toggleCardExpansion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="pb-10 md:pb-20 bg-[#fff9f2] font-sans min-h-screen selection:bg-orange-200 overflow-x-hidden">

      {/* --- HERO SECTION WITH VIDEO BACKGROUND --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover brightness-[0.4]"
            poster="https://images.unsplash.com/photo-1524226416824-745d83af190b?q=80&w=2000"
          >
            <source
              src="/sample-5.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/20 via-transparent to-orange-950/20"></div>

        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-100 text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-4 backdrop-blur-md">
              The Land of Kings
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-white mb-4 md:mb-6 tracking-tighter drop-shadow-2xl">
              RAJAST<span className="text-orange-500">HAN</span>
            </h1>
            <p className="text-gray-200 text-xs sm:text-sm md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
              Experience the royal soul where every stone tells a story of valor.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-20 -mt-10 md:-mt-20">

        {/* --- QUICK INFO BAR (COMPACT RESPONSIVE) --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-10 md:mb-16">
          {[
            { label: "Theme", val: "Royal Heritage", icon: <Crown className="w-4 h-4 text-orange-600" /> },
            { label: "Food", val: "Dal Baati Churma", icon: <UtensilsCrossed className="w-4 h-4 text-orange-600" /> },
            { label: "Climate", val: "Arid / Desert", icon: <Sun className="w-4 h-4 text-orange-600" /> },
            { label: "Safety", val: "Highly Touristy", icon: <ShieldCheck className="w-4 h-4 text-orange-600" /> }
          ].map((info, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -3 }}
              className="bg-white p-3 md:p-5 rounded-xl md:rounded-2xl flex items-center gap-3 md:gap-4 shadow-md border border-orange-50"
            >
              <div className="bg-orange-50 p-2 md:p-3 rounded-xl shrink-0">
                {info.icon}
              </div>

              <div className="min-w-0">
                <p className="text-[8px] md:text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  {info.label}
                </p>
                <p className="text-xs md:text-sm font-bold text-slate-800 truncate">
                  {info.val}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        {/* --- CULTURE SECTION --- */}
        <div className="mb-20 md:mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1563294334-0348888b7705?q=80&w=1000"
                className="rounded-[3rem] w-full h-[350px] md:h-[500px] object-cover shadow-2xl"
                alt="Culture"
              />
              <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 md:p-10 rounded-[2.5rem] shadow-2xl hidden md:block max-w-xs">
                <Music className="mb-4 w-8 h-8" />
                <h4 className="font-bold text-xl mb-2">Folk Soul</h4>
                <p className="text-xs text-orange-100 font-light leading-relaxed">Experience the Ghoomar dance and Kalbeliya music under the starlit sky.</p>
              </div>
            </div>
            <div className="space-y-6 md:pl-10">
              <span className="text-orange-600 font-black uppercase text-xs tracking-widest">A Legacy of centuries</span>
              <h2 className="text-3xl md:text-6xl font-black text-slate-900 leading-none">Vibrant <br /> <span className="text-orange-700">Culture</span></h2>
              <p className="text-slate-500 text-sm md:text-lg leading-relaxed">
                Rajasthan isn't just a place; it's an emotion. From the intricate block prints of Sanganer to the camel fairs of Pushkar, the culture is a riot of colors and traditions.
              </p>
              <div className="flex gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-1">
                  <Landmark className="text-orange-600 mb-2" />
                  <h5 className="font-bold text-sm">Forts</h5>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-1">
                  <Music className="text-orange-600 mb-2" />
                  <h5 className="font-bold text-sm">Music</h5>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-1">
                  <ShoppingBag className="text-orange-600 mb-2" />
                  <h5 className="font-bold text-sm">Arts</h5>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- FILTER & PACKAGES --- */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Choose Your <span className="text-orange-600">Journey</span></h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["All", "Heritage", "Adventure", "Luxury"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-6 md:px-10 py-3 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${activeFilter === tab
                  ? "bg-orange-700 text-white shadow-xl scale-105"
                  : "bg-white text-slate-500 hover:bg-orange-50 border border-slate-100"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* --- EXPANDED PACKAGE GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => {
              const isExpanded = expandedId === pkg.id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={pkg.id}
                  className={`group bg-white rounded-[2.5rem] overflow-hidden transition-all duration-300 flex flex-col ${isExpanded ? "ring-2 ring-orange-600 shadow-2xl scale-[1.01]" : "border border-slate-100 shadow-sm hover:shadow-2xl"
                    }`}
                >
                  <div className="h-64 relative overflow-hidden">
                    <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-orange-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {pkg.category} Choice
                    </div>
                  </div>

                  <div className="p-8 md:p-10 flex flex-col flex-grow">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-[10px] font-black text-orange-800 bg-orange-50 px-4 py-2 rounded-xl">
                        <Clock className="w-3.5 h-3.5 inline mr-1" /> {pkg.days}
                      </span>
                      <div className="flex items-center text-sm font-black">
                        <Star className="w-4 h-4 text-orange-500 fill-current mr-1" /> {pkg.rating.toFixed(1)}
                      </div>
                    </div>

                    <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-orange-700 transition-colors h-14 md:h-16 line-clamp-2">
                      {pkg.name}
                    </h3>

                    {/* Smooth Expandable Content Panel */}
                    <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100 my-4" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="p-4 bg-orange-50/40 rounded-2xl border border-orange-100/50 space-y-4">
                          <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{pkg.description}</p>
                          <div className="space-y-2">
                            {pkg.includes.map((inc, i) => (
                              <div key={i} className="flex items-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-wider">
                                <CheckCircle2 size={14} className="text-orange-600 flex-shrink-0" />
                                {inc}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Primary Actions Grid */}
                    <div className="mt-auto pt-6 border-t border-dashed border-slate-100 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Imperial Stay From</p>
                          <p className="text-2xl md:text-3xl font-black text-slate-900">₹{pkg.price}</p>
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
                          className="bg-sky-800 text-white p-3 md:p-4 rounded-xl md:rounded-2xl hover:bg-black transition-all shadow-lg"
                        >
                          <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                      </div>

                      <button
                        onClick={() => toggleCardExpansion(pkg.id)}
                        className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${isExpanded ? "bg-slate-100 text-slate-500" : "bg-orange-50 text-orange-900 hover:bg-orange-100"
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

        {/* --- TRAVEL GUIDE (FAQ) --- */}
        <div className="mt-20 md:mt-40">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-30"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div>
                <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">Essential <br /> <span className="text-orange-500">Travel Guide</span></h2>
                <p className="text-slate-400 font-light leading-relaxed mb-8">Padharo Mhare Des! Some tips for your royal expedition.</p>
              </div>
              <div className="lg:col-span-2 space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-white/10 pb-4">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full flex items-center justify-between text-left py-4 hover:text-orange-400 transition-colors"
                    >
                      <span className="font-bold text-sm md:text-lg pr-6">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === index ? 'rotate-180 text-orange-500' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                          <p className="text-slate-400 text-xs md:text-base leading-relaxed py-2 font-light">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
  );
};

export default Rajasthan;