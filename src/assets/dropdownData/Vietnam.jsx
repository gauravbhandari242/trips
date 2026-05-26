// ================= IMPORTS =================
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  MapPin,
  Clock,
  Star,
  ArrowRight,
  ArrowLeft,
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
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showBookingPage, setShowBookingPage] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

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
  
  // ================= PACKAGES =================//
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
      description:
        "Experience overnight luxury cruising, emerald water kayaking, and exploring hidden limestone caves.",
      includes: [
        "4-Star Cruise Stay",
        "All Meals Boarding",
        "Guided Kayaking Safaris",
      ],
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
      description:
        "Immerse yourself in ancient architecture, local street food trails, and premium private rowing boat tours.",
      includes: [
        "Boutique Hotels",
        "Traditional Food Walks",
        "Rowboat Entrance Passes",
      ],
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
      description:
        "Witness the magnificent Golden Hand Bridge and walk the historic glowing lantern-lit streets of Hoi An.",
      includes: [
        "Ba Na Hills Cable Car",
        "Heritage Walking Tour",
        "Airport Transfers",
      ],
    },
  ];

  // ================= FAQ =================
  const faqs = [
    {
      q: "Vietnam ke liye best time kab hai?",
      a: "Vietnam visit karne ka best time November se April tak hota hai.",
    },
    {
      q: "Vietnam safe country hai?",
      a: "Vietnam families aur solo travelers dono ke liye safe country hai.",
    },
  ];

  // ================= CULTURE DATA =================
  const culturalHighlights = [
    {
      title: "Traditional Pho",
      desc: "Rich noodle soup with herbs and meat.",
      icon: (
        <Utensils className="w-6 h-6 text-emerald-600" />
      ),
      img: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=500",
    },
    {
      title: "Egg Coffee",
      desc: "Famous creamy Vietnamese coffee.",
      icon: (
        <Coffee className="w-6 h-6 text-emerald-600" />
      ),
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500",
    },
    {
      title: "Lantern Festival",
      desc: "Hoi An glowing lantern streets.",
      icon: (
        <Sparkles className="w-6 h-6 text-emerald-600" />
      ),
      img: "https://images.unsplash.com/photo-1555661530-68c8e98db4e6?auto=format&fit=crop&w=500",
    },
  ];

  // ================= FILTER LOGIC =================
  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter(
          (pkg) => pkg.category === activeFilter
        );

  const toggleCardExpansion = (id) => {
    setExpandedId(
      expandedId === id ? null : id
    );
  };

  return (
    <div className="bg-[#F8FAFB] min-h-screen overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.45]"
          alt=""
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-4">
          <p className="text-emerald-400 uppercase tracking-[0.4em] text-xs font-black mb-4">
            Ancient Soul, Vibrant Spirit
          </p>

          <h1 className="text-6xl md:text-[9rem] font-black text-white leading-none">
            VIET
            <span className="text-emerald-500">
              NAM
            </span>
          </h1>

          <p className="text-white/80 max-w-2xl mx-auto mt-6 text-sm md:text-xl">
            Explore emerald bays, glowing lantern
            streets and tropical beaches.
          </p>
        </div>
      </section>

      {/* ================= MAIN ================= */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-6 relative z-20">

        {/* ================= INFO CARDS ================= */}
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">

  {[
    {
      label: "Visa",
      val: "Easy E-Visa",
      icon: (
        <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
      ),
    },
    {
      label: "Currency",
      val: "Vietnamese Dong",
      icon: (
        <Anchor className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
      ),
    },
    {
      label: "Food",
      val: "Pho & Banh Mi",
      icon: (
        <Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
      ),
    },
    {
      label: "Vibe",
      val: "Authentic Bliss",
      icon: (
        <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
      ),
    },
  ].map((item, i) => (
    <div
      key={i}
      className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-md sm:shadow-xl flex items-center gap-2 sm:gap-4"
    >
      <div className="bg-emerald-50 p-2 sm:p-3 rounded-xl sm:rounded-2xl flex-shrink-0">
        {item.icon}
      </div>

      <div className="min-w-0">
        <p className="text-[8px] sm:text-[10px] uppercase font-black tracking-wider text-gray-400 truncate">
          {item.label}
        </p>

        <h4 className="font-black text-[11px] sm:text-base text-gray-800 leading-tight">
          {item.val}
        </h4>
      </div>
    </div>
  ))}
</div>

        {/* ================= FILTERS ================= */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">

          {[
            "All",
            "Cruise",
            "Culture",
            "City",
          ].map((tab) => (
            <button
              key={tab}
              onClick={() =>
                setActiveFilter(tab)
              }
              className={`px-6 py-3 rounded-2xl text-xs uppercase font-black tracking-widest transition-all ${
                activeFilter === tab
                  ? "bg-emerald-800 text-white"
                  : "bg-white border border-emerald-100 text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ================= PACKAGES ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-28">

          {filteredPackages.map((pkg) => {
            const isExpanded =
              expandedId === pkg.id;

            return (
              <motion.div
                key={pkg.id}
                whileHover={{ y: -8 }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-emerald-50 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={pkg.img}
                    alt={pkg.name}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute top-5 left-5 bg-emerald-900 text-white px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-black">
                    {pkg.category}
                  </div>
                </div>

                <div className="p-8">

                  <div className="flex items-center justify-between mb-5">
                    <span className="bg-emerald-50 text-emerald-800 text-[11px] font-black px-4 py-2 rounded-xl flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" />
                      {pkg.days}
                    </span>

                    <span className="bg-gray-50 px-3 py-2 rounded-xl flex items-center text-sm font-black">
                      <Star className="w-4 h-4 text-orange-400 fill-orange-400 mr-1" />
                      {pkg.rating}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-gray-800 mb-2">
                    {pkg.name}
                  </h3>

                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <MapPin className="w-4 h-4 mr-2 text-emerald-600" />
                    {pkg.location}
                  </div>

                  <button
                    onClick={() =>
                      toggleCardExpansion(pkg.id)
                    }
                    className="text-emerald-700 text-sm font-black mb-4"
                  >
                    {isExpanded
                      ? "Hide Details"
                      : "View Details"}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          height: 0,
                        }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="bg-slate-50 rounded-2xl p-4 mb-5 border border-slate-100">
                          <p className="text-slate-500 text-sm leading-relaxed mb-4">
                            {pkg.description}
                          </p>

                          <div className="space-y-2">
                            {pkg.includes.map(
                              (inc, i) => (
                                <div
                                  key={i}
                                  className="flex items-center gap-2 text-xs font-black text-slate-700 uppercase"
                                >
                                  <CheckCircle2
                                    size={14}
                                    className="text-emerald-600"
                                  />
                                  {inc}
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="pt-6 border-t border-emerald-50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">
                        Starting At
                      </p>

                      <h4 className="text-3xl font-black text-emerald-950">
                        ₹{pkg.price}
                      </h4>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedTrip(pkg);
                        setShowBookingPage(true);
                      }}
                      className="bg-emerald-800 hover:bg-black text-white p-4 rounded-2xl transition-all"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= CULTURE ================= */}
        <section className="mb-28">

          <div className="text-center mb-16">
            <span className="text-emerald-600 font-black tracking-widest text-xs uppercase bg-emerald-50 px-4 py-2 rounded-full">
              Taste & Traditions
            </span>

            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-4">
              Vietnamese Food & Culture
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {culturalHighlights.map(
              (cul, index) => (
                <div
                  key={index}
                  className="bg-white rounded-4xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="h-52 overflow-hidden relative">
                    <img
                      src={cul.img}
                      alt={cul.title}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute bottom-4 left-4 bg-white p-3 rounded-xl shadow-lg">
                      {cul.icon}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-black text-slate-800 mb-2">
                      {cul.title}
                    </h3>

                    <p className="text-slate-500 text-sm">
                      {cul.desc}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="max-w-4xl mx-auto mb-24">

          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">

            {faqs.map((faq, idx) => {
              const isOpen =
                openFaq === idx;

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(
                        isOpen ? null : idx
                      )
                    }
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-black text-slate-800">
                      {faq.q}
                    </span>

                    <ChevronDown
                      className={`w-5 h-5 text-emerald-700 transition-transform ${
                        isOpen
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          height: 0,
                        }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="p-6 pt-0 text-sm text-slate-500">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* BOOKING MODAL */}
            {showBookingPage && selectedTrip && (
              <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
                <div className="bg-white w-full max-w-4xl rounded-3xl sm:rounded-4xl shadow-2xl overflow-hidden relative border border-slate-100">
      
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
                          src={selectedTrip.img}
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
                          {selectedTrip.description}
                        </p>

                      <div className="pt-4 border-t border-slate-100 mt-5">
                        <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">
                          Price Value
                        </span>
      
                        <div className="text-3xl font-black text-slate-950">
                          ₹{selectedTrip.price}
                        </div>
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
    </div>
  );
};

export default Vietnam;