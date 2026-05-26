import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  ChevronDown,
  Clock,
  CheckCircle2,
  Mountain,
  Zap,
  Snowflake,
  ShoppingBag,
  Coffee,
} from "lucide-react";

const Manali = () => {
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
      name: "Solang Valley Adventure",
      days: "3 Days / 2 Nights",
      price: "8,500",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop",
      description: "Get your adrenaline pumping in the adventure hub of Manali. Experience snow fields, open skies, and extreme mountain sports.",
      includes: ["Paragliding Sessions", "Zorbing Experience Tickets", "Riverside Camping Gear"]
    },
    {
      id: 2,
      name: "Old Manali Riverside Stay",
      days: "4 Days / 3 Nights",
      price: "12,000",
      rating: 4.8,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1596701062351-be4f6a455294?q=80&w=1000&auto=format&fit=crop",
      description: "Unwind away from the crowds amidst pine trees, rustic wooden cafes, and the calming rhythmic sound of the pristine river flow.",
      includes: ["Premium Wooden Cottage", "Guided Local Cafe Crawls", "Live Acoustic Night Entry"]
    },
    {
      id: 3,
      name: "Rohtang Pass Expedition",
      days: "5 Days / 4 Nights",
      price: "15,500",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1605649440416-43f9426216d9?q=80&w=1000&auto=format&fit=crop",
      description: "A premium journey up to the legendary high mountain pass. Touch the snow walls and breathe the absolute purest Himalayan air.",
      includes: ["Guaranteed Rohtang Permit", "Heated Premium SUV Luxury Drive", "5-Star Luxury Resort Stay"]
    },
    {
      id: 4,
      name: "Honeymoon Bliss Premium Resort",
      days: "5 Days / 4 Nights",
      price: "24,500",
      rating: 4.9,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?q=80&w=1000&auto=format&fit=crop",
      description: "Celebrate luxury in deep Himalayan landscapes. Features top-tier premium suites overlooking the majestic snow-capped peaks.",
      includes: ["Private Balcony Jacuzzi", "Candlelight Dinner Setup", "Private Apple Orchard Walk"]
    },
    {
      id: 5,
      name: "Kasol & Manikaran Backpack Trail",
      days: "4 Days / 3 Nights",
      price: "9,800",
      rating: 4.7,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1601999109332-542b18dbec57?q=80&w=1000&auto=format&fit=crop",
      description: "Venture deep into Parvati Valley. Experience vibrant local artisan markets, traditional hot water springs, and spiritual trail walks.",
      includes: ["Manikaran Sahib VIP Entry", "Riverside Cafe Voucher", "Group Trekking Leader"]
    },
    {
      id: 6,
      name: "Winter Snowboarding Masterclass",
      days: "6 Days / 5 Nights",
      price: "19,000",
      rating: 5.0,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1529338296731-246df7076735?q=80&w=1000&auto=format&fit=crop",
      description: "Master the slopes under expert surveillance. From basic body balancing setups to advanced gliding methodologies on thick snow sheets.",
      includes: ["Professional Snowboarding Gear", "Certified Instructor Hours", "Medical & Safety Coverage"]
    }
  ];

  const faqs = [
    {
      q: "Manali visit karne ka sabse accha samay kab hai?",
      a: "Snow lovers ke liye December se February best hai. Agar aap suhana mausam aur greenery chahte hain, toh March se June ke beech plan karein."
    },
    {
      q: "Kya Rohtang Pass ke liye permit zaroori hai?",
      a: "Ji haan, Rohtang Pass jane ke liye special permit lagta hai jo limited hota hai. Humare packages mein aksar ye inclusion rehta hai."
    },
    {
      q: "Manali mein networking aur internet kaisa hai?",
      a: "Main Manali aur Old Manali mein 4G/5G connectivity kaafi acchi hai, jo work-from-mountains ke liye perfect hai."
    }
  ];

  const filteredPackages = activeFilter === "All" ? packages : packages.filter(pkg => pkg.category === activeFilter);

  const toggleCardExpansion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="pb-10 md:pb-20 bg-[#f0f4f8] font-sans min-h-screen selection:bg-sky-200 overflow-x-hidden">

      {/* --- HERO SECTION WITH VIDEO BACKGROUND --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full h-full"
          >
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover brightness-75"
              poster="https://images.unsplash.com/photo-1591267990532-e5bdb659ef71?q=80&w=2000"
            >
              <source
                src="/sample-5.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        </div>

        <div className="relative z-20 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-4 backdrop-blur-md">
              The Valley of Gods
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-white mb-4 md:mb-6 tracking-tighter drop-shadow-2xl">
              MAN<span className="text-sky-400">ALI</span>
            </h1>
            <p className="text-gray-200 text-xs sm:text-sm md:text-2xl max-w-2xl mx-auto font-light italic leading-relaxed">
              Find your soul where the earth meets the sky.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-30 -mt-8 md:-mt-16">

        {/* --- QUICK INFO BAR --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mb-10 md:mb-14">
          {[
            {
              label: "Permit",
              val: "Rohtang Ready",
              icon: <Mountain className="w-4 h-4 md:w-5 md:h-5 text-sky-600" />,
            },
            {
              label: "Vibe",
              val: "Adventurous",
              icon: <Zap className="w-4 h-4 md:w-5 md:h-5 text-sky-600" />,
            },
            {
              label: "Weather",
              val: "Chilly / Snowy",
              icon: <Snowflake className="w-4 h-4 md:w-5 md:h-5 text-sky-600" />,
            },
            {
              label: "Safety",
              val: "Expert Guides",
              icon: <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-sky-600" />,
            },
          ].map((info, i) => (
            <motion.div
              whileHover={{ y: -4 }}
              key={i}
              className="bg-white px-3 py-3 md:px-5 md:py-4 rounded-2xl flex items-center gap-3 shadow-md border border-slate-100"
            >
              {/* ICON */}
              <div className="bg-sky-50 p-2 md:p-3 rounded-xl shrink-0">
                {info.icon}
              </div>

              {/* TEXT */}
              <div className="min-w-0">
                <p className="text-[8px] md:text-[10px] uppercase font-black text-slate-400 tracking-wider truncate">
                  {info.label}
                </p>

                <p className="text-[11px] md:text-sm font-black text-slate-800 leading-tight">
                  {info.val}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        {/* --- FILTER TABS --- */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10 md:mb-12">
          {["All", "Adventure", "Leisure", "Luxury"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-5 md:px-8 py-2 md:py-3 rounded-xl md:rounded-2xl text-[9px] md:text-[11px] font-black transition-all uppercase tracking-widest ${activeFilter === tab
                ? "bg-sky-800 text-white shadow-lg shadow-sky-200 scale-105"
                : "bg-white text-slate-500 hover:bg-sky-50 border border-slate-100 shadow-sm"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* --- PACKAGE GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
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
                  className={`group bg-white rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden transition-all duration-300 flex flex-col ${isExpanded ? "ring-2 ring-sky-600 shadow-2xl scale-[1.01]" : "border border-slate-100 shadow-sm hover:shadow-2xl"
                    }`}
                >
                  <div className="h-48 sm:h-64 relative overflow-hidden">
                    <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-sky-600 text-white px-3 py-1 md:px-4 md:py-1.5 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-widest">
                      {pkg.category} Choice
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-center mb-4 md:mb-6">
                      <span className="text-[9px] md:text-[11px] font-black text-sky-800 bg-sky-50 px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl">
                        <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 inline mr-1 mb-0.5" /> {pkg.days}
                      </span>
                      <div className="flex items-center text-xs md:text-sm font-black text-slate-800">
                        <Star className="w-3.5 h-3.5 md:w-4 md:h-4 text-sky-600 fill-current mr-1" /> {pkg.rating.toFixed(1)}
                      </div>
                    </div>

                    <h3 className="text-lg md:text-xl font-black text-slate-900 mb-4 leading-tight group-hover:text-sky-700 transition-colors line-clamp-2 h-14 md:h-16">
                      {pkg.name}
                    </h3>

                    {/* Expandable Inclusions Section */}
                    <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100 my-4" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-100/70 space-y-4">
                          <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{pkg.description}</p>
                          <div className="space-y-2">
                            {pkg.includes.map((inc, i) => (
                              <div key={i} className="flex items-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-wider">
                                <CheckCircle2 size={14} className="text-sky-600 flex-shrink-0" />
                                {inc}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions and Pricing Panel */}
                    <div className="mt-auto pt-4 md:pt-6 border-t border-dashed border-slate-100 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[8px] md:text-[10px] text-slate-400 font-black uppercase tracking-widest">Starting At</p>
                          <p className="text-xl md:text-2xl font-black text-slate-900">₹{pkg.price}</p>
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
                        </button>               </div>

                      <button
                        onClick={() => toggleCardExpansion(pkg.id)}
                        className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${isExpanded ? "bg-slate-100 text-slate-500" : "bg-sky-50 text-sky-800 hover:bg-sky-100"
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

        {/* --- FAQ SECTION --- */}
        <div className="mt-20 md:mt-32">
          <div className="text-center mb-10 md:mb-16 px-4">
            <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-2 md:mb-4">Travel <span className="text-sky-700">Guide</span></h2>
            <p className="text-xs md:text-base text-slate-500 font-medium">Mountain lovers ke liye kuch zaroori jankari.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 md:space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-5 md:p-8 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-black text-slate-800 text-sm md:text-lg pr-4 leading-snug">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 md:w-5 md:h-5 text-sky-700 shrink-0 transition-transform duration-500 ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-5 md:px-8 pb-5 md:pb-8"
                    >
                      <p className="text-slate-500 leading-relaxed text-xs md:text-base border-t border-slate-50 pt-4 md:pt-6">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* --- HIGHLIGHTS --- */}
        <div className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {[
            { title: "Old Manali", desc: "Experience the hippie culture, cozy cafes, and artistic vibes.", icon: <Coffee className="w-5 h-5 md:w-6 md:h-6" /> },
            { title: "Beas River", desc: "Nature walks and white-water rafting for the thrill-seekers.", icon: <Zap className="w-5 h-5 md:w-6 md:h-6" /> },
            { title: "Mall Road", desc: "Perfect spot for local shopping and authentic Himalayan food.", icon: <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" /> }
          ].map((item, i) => (
            <motion.div
              whileHover={{ scale: 1.02 }}
              key={i}
              className="bg-slate-900 text-white p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] shadow-xl"
            >
              <div className="bg-sky-600 w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-xl md:rounded-2xl mb-4 md:mb-8">
                {item.icon}
              </div>
              <h4 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">{item.title}</h4>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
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
  );
};

export default Manali;