const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import toast from 'react-hot-toast';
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

  const [dbTrips, setDbTrips] = useState([]);
  const [loadingDb, setLoadingDb] = useState(true);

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

  // Fetch Rajasthan Packages dynamically from DB
  useEffect(() => {
    const getRajasthanTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${_API}/api/trips`);
        const result = await response.json();
        if (result.success) {
          const rajasthanTrips = result.data.filter(t => 
            (t.location && t.location.toLowerCase().includes("rajasthan")) ||
            (t.title && t.title.toLowerCase().includes("rajasthan"))
          );
          setDbTrips(rajasthanTrips);
        }
      } catch (error) {
        console.error("Error fetching Rajasthan trips from DB:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    getRajasthanTrips();
  }, []);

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
      toast.error("Please fill all required fields");
      return;
    }

    isSubmitting.current = true;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/bookings`,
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
        toast.success("Booking Submitted Successfully!");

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

      toast.error("Server Error");
    } finally {
      isSubmitting.current = false;
    }
  };

  // Expanded Packages Array with 6 unique premium cards
  const staticPackages = [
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

  const dbMapped = dbTrips.map((t) => ({
    id: t._id,
    name: t.title,
    days: t.duration || "Custom",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    rating: 4.8,
    category: t.category === "Weekend" ? "Adventure" : t.category === "International" ? "Luxury" : (t.category || "Heritage"),
    img: t.image || t.mainImage || "https://images.unsplash.com/photo-1599661046289-e31897c93e14?q=80&w=1000&auto=format&fit=crop",
    description: t.description || "Authentic expedition to Rajasthan.",
    includes: ["Hotel Stay", "Sightseeing", "Transfers"]
  }));

  const packages = dbMapped.length > 0 ? dbMapped : staticPackages;

  const faqs = [
    {
      q: "Rajasthan ghumne ke liye best mahine kaunse hain?",
      a: "October se March tak ka samay best hai kyunki mausam suhana rehta hai. Garmiyon (April-June) mein yahan kaafi zyada temperature hota."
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-20 -mt-10 md:-mt-12">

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
            {["All", ...new Set(packages.map((pkg) => pkg.category))].map((tab) => (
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
          {loadingDb && dbTrips.length === 0 ? (
            <div className="col-span-full py-12 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-slate-500 text-sm font-bold">Checking packages...</p>
            </div>
          ) : (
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
                              {pkg.includes && pkg.includes.map((inc, i) => (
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
          )}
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
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto">
      
          <div className="min-h-screen flex items-end sm:items-center justify-center">
      
            <div className="bg-white w-full max-w-3xl rounded-t-[24px] sm:rounded-[28px] overflow-hidden shadow-2xl">
      
              {/* HEADER */}
              <div className="px-3 py-2.5 border-b border-slate-100 flex items-center justify-between">
      
                <div className="flex items-center gap-2">
      
                  <button
                    onClick={() => {
                      setShowBookingPage(false);
                      setSelectedTrip(null);
                    }}
                    className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center"
                  >
                    <ArrowLeft size={14} />
                  </button>
      
                  <div>
                    <h2 className="text-sm font-black text-slate-900">
                      Customize Trip
                    </h2>
      
                    <p className="text-[9px] text-slate-400">
                      Quick Booking
                    </p>
                  </div>
                </div>
      
                <span className="text-[8px] font-black uppercase px-2 py-1 rounded-md bg-cyan-50 text-cyan-600">
                  {selectedTrip.category}
                </span>
              </div>
      
              {/* BODY */}
              <div className="p-3 grid grid-cols-1 lg:grid-cols-12 gap-3">
      
                {/* LEFT */}
                <div className="lg:col-span-5">
      
                  <div className="h-28 sm:h-44 rounded-xl overflow-hidden">
                    <img
                      src={selectedTrip.image}
                      alt={selectedTrip.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
      
                  <div className="mt-2">
      
                    <h1 className="text-lg sm:text-2xl font-black text-slate-900 leading-tight">
                      {selectedTrip.name}
                    </h1>
      
                    <p className="text-[8px] uppercase tracking-[2px] text-cyan-500 font-black mt-1">
                      {selectedTrip.days}
                    </p>
      
                    <p className="text-[11px] text-slate-500 mt-2 leading-relaxed line-clamp-2">
                      {selectedTrip.details}
                    </p>
      
                    <div className="mt-3 pt-2 border-t border-slate-100">
      
                      <span className="text-[8px] uppercase text-slate-400 font-black tracking-wider">
                        Starting Price
                      </span>
      
                      <div className="text-xl sm:text-2xl font-black text-slate-950">
                        ₹{selectedTrip.price}
                      </div>
                    </div>
                  </div>
                </div>
      
                {/* RIGHT */}
                <div className="lg:col-span-7">
      
                  <form
                    onSubmit={handleBooking}
                    className="bg-slate-50 border border-slate-100 rounded-xl p-3"
                  >
      
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Full Name"
                          value={bookingData.fullName}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-[11px] outline-none focus:border-cyan-500"
                        />
                      </div>
      
                      <div>
                        <input
                          type="email"
                          name="email"
                          placeholder="Email"
                          value={bookingData.email}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-[11px] outline-none focus:border-cyan-500"
                        />
                      </div>
      
                      <div>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Phone"
                          value={bookingData.phone}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-[11px] outline-none focus:border-cyan-500"
                        />
                      </div>
      
                      <div className="sm:col-span-2">
                        <input
                          type="date"
                          name="travelDate"
                          value={bookingData.travelDate}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-[11px] outline-none focus:border-cyan-500"
                        />
                      </div>
      
                      <div className="sm:col-span-2">
                        <textarea
                          rows="2"
                          name="message"
                          placeholder="Special Requirements..."
                          value={bookingData.message}
                          onChange={handleChange}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-[11px] resize-none outline-none focus:border-cyan-500"
                        ></textarea>
                      </div>
      
                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          className="w-full h-10 rounded-lg bg-slate-900 hover:bg-cyan-500 text-white text-[10px] font-black uppercase tracking-widest transition-all"
                        >
                          Confirm Booking
                        </button>
                      </div>
      
                    </div>
                  </form>
                </div>
      
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rajasthan;