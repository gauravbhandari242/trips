// ================= IMPORTS =================
import React, { useState, useEffect, useRef } from "react"; // 1. Added useRef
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
  const [activeFilter, setActiveFilter] = useState("All");
    const [openFaq, setOpenFaq] = useState(null);
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [showBookingPage, setShowBookingPage] = useState(false);
  
    const [bookingData, setBookingData] = useState({
      fullName: "",
      email: "",
      phone: "",
      travelDate: "",
      message: "",
    });
  
    const handleChange = (e) => {
      setBookingData({
        ...bookingData,
        [e.target.name]: e.target.value,
      });
    };
  
    const isSubmitting = useRef(false); // 2. Initialize lock
  
    useEffect(() => {
      if (showBookingPage) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "auto";
      }
  
      return () => {
        document.body.style.overflow = "auto";
      };
    }, [showBookingPage]);
  
    const handleBooking = async (e) => {
      e.preventDefault();
  
      // 3. BLOCK double-click instantly
      if (isSubmitting.current) return;
  
      if (
        !bookingData.fullName ||
        !bookingData.email ||
        !bookingData.phone ||
        !bookingData.travelDate
      ) {
        alert("Please fill all required fields");
        return;
      }
  
      // 4. Set lock to true
      isSubmitting.current = true;
  
      try {
        const response = await fetch("http://localhost:5000/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...bookingData,
            tripName: selectedTrip.name,
            tripPrice: selectedTrip.price,
            tripLocation: selectedTrip.location,
          }),
        });
  
        let data = {};
        try { data = await response.json(); } catch (err) { data = {}; }
  
        if (response.ok) {
          alert("Booking Submitted Successfully!");
          setBookingData({ fullName: "", email: "", phone: "", travelDate: "", message: "" });
          setShowBookingPage(false);
          setSelectedTrip(null);
        } else {
          alert(data.message || "Booking Failed");
        }
      } catch (error) {
        console.log("Booking Error:", error);
        alert("Server Error");
      } finally {
        // 5. UNLOCK in all cases (success or failure)
        isSubmitting.current = false;
      }
    }
  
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
<section className="relative h-[40vh] md:h-[60vh] flex flex-col justify-between overflow-hidden">
  
  {/* VIDEO */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/29224-374487088_medium.mp4" type="video/mp4" />
  </video>

  {/* OVERLAY & GRADIENT */}
  <div className="absolute inset-0 bg-black/50 z-[1]" />
  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-[2]" />

  {/* CENTERED CONTENT (Pushed up slightly to make room for cards) */}
  <div className="relative z-10 flex-grow flex items-center justify-center px-4">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-center"
    >
      <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md text-white px-4 py-1 rounded-full text-[8px] md:text-xs uppercase tracking-[0.3em] font-black mb-1">
        <Sun className="w-2 h-2 text-yellow-300" />
        Island Of Gods
      </span>
      <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white tracking-tight leading-none">
        BA<span className="text-amber-400">LI</span>
      </h1>
    </motion.div>
  </div>

  {/* BOTTOM INFO CARDS - Pinned to absolute bottom */}
  <div className="relative z-20 w-full px-4 pb-6 md:pb-10">
    <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
      {[
        { label: "Visa", val: "VoA Available", icon: <Plane className="w-4 h-4 text-amber-400" /> },
        { label: "Best Time", val: "April - Oct", icon: <Compass className="w-4 h-4 text-amber-400" /> },
        { label: "Vibe", val: "Zen & Luxury", icon: <Waves className="w-4 h-4 text-amber-400" /> },
        { label: "Photos", val: "Insta-Worthy", icon: <Camera className="w-4 h-4 text-amber-400" /> },
      ].map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -5 }}
          className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-3 hover:bg-white/20 transition-all cursor-pointer flex flex-col items-center text-center"
        >
          <div className="mb-1">{item.icon}</div>
          <p className="text-[5px] uppercase font-black text-white/60 tracking-widest">
            {item.label}
          </p>
          <h4 className="text-[10px] md:text-xs font-black text-white truncate">
            {item.val}
          </h4>
        </motion.div>
      ))}
    </div>
  </div>
</section>


<section className="py-20 px-4 bg-[#fdfaf5]">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
    
    {/* Left Side: Text Content */}
    <div>
      <h2 className="text-sm font-black text-amber-500 uppercase tracking-[0.2em] mb-4">
        Our Story
      </h2>
      <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
        Crafting Unforgettable Bali Experiences
      </h3>
      <p className="text-slate-600 mb-6 leading-relaxed">
        We believe that travel is more than just visiting a destination; it's about connecting with the soul of a place. 
        From the misty highlands of Ubud to the pristine, sun-drenched beaches of Uluwatu, we curate 
        hand-picked experiences that blend authentic Balinese culture with modern luxury.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div className="border-l-4 border-amber-500 pl-4">
          <h4 className="font-black text-slate-900">10+ Years</h4>
          <p className="text-xs text-slate-500">Of Local Expertise</p>
        </div>
        <div className="border-l-4 border-amber-500 pl-4">
          <h4 className="font-black text-slate-900">5,000+</h4>
          <p className="text-xs text-slate-500">Happy Travelers</p>
        </div>
      </div>
    </div>

    {/* Right Side: Image/Visuals */}
    <div className="grid grid-cols-2 gap-4">
      <img 
        src="/bali-temple.jpg" 
        alt="Bali Temple" 
        className="rounded-3xl h-64 w-full object-cover transform translate-y-8" 
      />
      <img 
        src="/bali-beach.jpg" 
        alt="Bali Beach" 
        className="rounded-3xl h-64 w-full object-cover" 
      />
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

      {/* BOOKING MODAL */}
            {showBookingPage && selectedTrip && (
              <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
                <div className="bg-white w-full max-w-4xl rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl overflow-hidden relative border border-slate-100">
      
                  {/* HEADER */}
                  <div className="bg-white border-b border-slate-100 px-4 sm:px-5 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setShowBookingPage(false);
                          setSelectedTrip(null);
                        }}
                        className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-cyan-500 hover:text-white flex items-center justify-center transition-all"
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
      
                    <span className="bg-cyan-50 text-cyan-600 border border-cyan-100 text-[10px] font-black uppercase px-3 py-1 rounded-lg">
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
      
                        <p className="uppercase tracking-widest text-cyan-500 text-[10px] font-black mt-1">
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
                            className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-cyan-500 text-sm"
                          />
                        </div>
      
                        <div>
                          <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={bookingData.email}
                            onChange={handleChange}
                            className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-cyan-500 text-sm"
                          />
                        </div>
      
                        <div>
                          <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={bookingData.phone}
                            onChange={handleChange}
                            className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-cyan-500 text-sm"
                          />
                        </div>
      
                        <div className="sm:col-span-2">
                          <input
                            type="date"
                            name="travelDate"
                            value={bookingData.travelDate}
                            onChange={handleChange}
                            className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-cyan-500 text-sm"
                          />
                        </div>
      
                        <div className="sm:col-span-2">
                          <textarea
                            rows="3"
                            name="message"
                            placeholder="Special Requirements (Optional)..."
                            value={bookingData.message}
                            onChange={handleChange}
                            className="w-full border border-slate-200 bg-white rounded-lg px-3 py-3 outline-none focus:border-cyan-500 text-sm resize-none"
                          ></textarea>
                        </div>
      
                        <div className="sm:col-span-2 mt-1">
                          <button
                            type="submit"
                            className="w-full bg-slate-900 hover:bg-cyan-500 text-white py-3 rounded-lg font-black text-xs uppercase tracking-wider transition-all duration-300"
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