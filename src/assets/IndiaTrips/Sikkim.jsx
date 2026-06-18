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
  Snowflake,
  CheckCircle2,
  ShoppingBag,
  Cloud,
  Utensils,
  ClipboardCheck,
  Play,
  Sparkles,
} from "lucide-react";

const Sikkim = () => {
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

  // Fetch Sikkim Packages dynamically from DB
  useEffect(() => {
    const getSikkimTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${_API}/api/trips`);
        const result = await response.json();
        if (result.success) {
          const sikkimTrips = result.data.filter(t => 
            (t.location && t.location.toLowerCase().includes("sikkim")) ||
            (t.title && t.title.toLowerCase().includes("sikkim"))
          );
          setDbTrips(sikkimTrips);
        }
      } catch (error) {
        console.error("Error fetching Sikkim trips from DB:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    getSikkimTrips();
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
    
  // 12 Premium Unique Cards Data Model
  const staticPackages = [
    {
      id: 1,
      name: "Tsomgo Lake & Nathula Pass",
      days: "5 Days / 4 Nights",
      price: "15,500",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1626078299034-748314b489c9?q=80&w=1000&auto=format&fit=crop",
      description: "Traverse high altitude winding roads to reach the sacred glacial lake and the legendary Indo-China border mountain pass.",
      includes: ["Nathula Pass Border Permit", "Milky-White Tsomgo Lake Ride", "Baba Mandir Guided Sightseeing"]
    },
    {
      id: 2,
      name: "Gangtok & Pelling Retreat",
      days: "6 Days / 5 Nights",
      price: "22,000",
      rating: 4.8,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1589135398309-1e4a72432647?q=80&w=1000&auto=format&fit=crop",
      description: "Relax amidst cascading mountain waterfalls, ancient Buddhist monasteries, and the breathtaking iconic Skywalk suspension view.",
      includes: ["Pelling Glass Skywalk Entry", "Premium Valley View Rooms", "Traditional Monastic Heritage Walk"]
    },
    {
      id: 3,
      name: "North Sikkim Wilderness Alpine Escape",
      days: "4 Days / 3 Nights",
      price: "19,500",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1602498456745-e9503b30470e?q=80&w=1000&auto=format&fit=crop",
      description: "A premium journey covering the high cold desert plains, vibrant wildflower valleys, and frozen mystical pristine rivers.",
      includes: ["Lachen & Lachung Premium Lodges", "Yumthang Valley Flower Trails", "Gurudongmar High-Altitude Transit"]
    },
    {
      id: 4,
      name: "Goechala High Altitude Trekking",
      days: "10 Days / 9 Nights",
      price: "28,500",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop",
      description: "An absolute bucket-list expedition bringing you face-to-face with the colossal majestic massive walls of Mt. Kanchenjunga.",
      includes: ["Professional Trekking Leaders", "High-Grade Mountain Camping Gear", "Kanchenjunga National Park Permits"]
    },
    {
      id: 5,
      name: "Zuluk Silk Route Historical Trail",
      days: "5 Days / 4 Nights",
      price: "14,200",
      rating: 4.7,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop",
      description: "Drive through the legendary ancient trade zig-zag hairpin loops offering unmatched views of deep misty virgin canyons.",
      includes: ["32 Hairpin Turn Loops Drive", "Thambi Viewpoint Sunrise Access", "Local Homestay Cultural Interactivity"]
    },
    {
      id: 6,
      name: "Namchi & Ravangla Spiritual Oasis",
      days: "4 Days / 3 Nights",
      price: "13,800",
      rating: 4.8,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1590005354167-6da97870c913?q=80&w=1000&auto=format&fit=crop",
      description: "Discover massive architectural wonders including the giant Buddha Park statue and Char Dham spiritual hill lookouts.",
      includes: ["Tathagata Tsal Buddha Park Entry", "Temi Tea Garden Walkways", "Private Luxury Sedan Comfort Drive"]
    },
    {
      id: 7,
      name: "Dzongri Mountain Ridge Expedition",
      days: "7 Days / 6 Nights",
      price: "21,000",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop",
      description: "Climb through thick beautiful rhododendron and oak forests to capture breathtaking panoramic sunrises from peak hill ridges.",
      includes: ["Certified Expedition Mountaineer", "All Rations & Inner Line Permits", "High-Altitude Wilderness First-Aid"]
    },
    {
      id: 8,
      name: "Temi Tea Estate Imperial Villa Stay",
      days: "3 Days / 2 Nights",
      price: "26,500",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1000&auto=format&fit=crop",
      description: "Live inside Sikkim's only iconic sprawling tea estate. Enjoy premium heritage tea tastings and boutique colonial living interiors.",
      includes: ["Private Tea Leaf Plucking Session", "Premium Organic Tea Tasting Lounge", "Ultra-Luxury Colonial Heritage Suite"]
    },
    {
      id: 9,
      name: "Yuksom Cradle of History Exploration",
      days: "5 Days / 4 Nights",
      price: "16,000",
      rating: 4.7,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1618083707368-b3823daa2726?q=80&w=1000&auto=format&fit=crop",
      description: "Travel back in time to the original historic capital of Sikkim. Peaceful forest trails and deep ancient coronation stone markers.",
      includes: ["Norbugang Coronation Throne Tour", "Dubdi Monastery Forest Trek", "Authentic Bhutia Tribe Cuisine Dinner"]
    },
    {
      id: 10,
      name: "Teesta River Whitewater Rafting Pack",
      days: "4 Days / 3 Nights",
      price: "12,900",
      rating: 4.8,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?q=80&w=1000&auto=format&fit=crop",
      description: "Conquer wild untamed Grade II to IV rapids of the icy Teesta River combined with white sand riverside bonfire camping.",
      includes: ["Grade-Tested Rafting Equipment", "Certified IRF River Instructors", "Riverside Sand Pit Tented Camping"]
    },
    {
      id: 11,
      name: "Kanchenjunga Organic Wellness Eco-Resort",
      days: "6 Days / 5 Nights",
      price: "32,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop",
      description: "Rejuvenate your senses with mountain-air meditation zones, therapeutic organic diets, and deep panoramic landscape luxury villas.",
      includes: ["Daily Mountain View Yoga Classes", "100% Farm-To-Table Organic Buffet", "Premium Himalayan Stone Therapy Spa"]
    },
    {
      id: 12,
      name: "Lachung Snowfall Winter Masterpiece",
      days: "5 Days / 4 Nights",
      price: "24,500",
      rating: 4.9,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=1000&auto=format&fit=crop",
      description: "Witness magic in the high valleys wrapped in dense powdery white snow. Best winter sights with complete sub-zero luxury comforts.",
      includes: ["Zero Point High Snow Excursion", "Heated Premium Winter Transport All Days", "Cozy Premium Wood-Fire Fireplace Suites"]
    }
  ];

  const dbMapped = dbTrips.map((t) => ({
    id: t._id,
    name: t.title,
    days: t.duration || "Custom",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    rating: 4.8,
    category: t.category === "Weekend" ? "Adventure" : t.category === "International" ? "Luxury" : (t.category || "Leisure"),
    img: t.image || t.mainImage || "https://images.unsplash.com/photo-1626078299034-748314b489c9?q=80&w=1000&auto=format&fit=crop",
    description: t.description || "Beautiful trip to Sikkim.",
    includes: ["Hotel Stay", "Sightseeing", "Transfers"]
  }));

  const packages = dbMapped.length > 0 ? dbMapped : staticPackages;

  const faqs = [
    {
      q: "Sikkim visit karne ka best time kaunsa hai?",
      a: "March se June aur October se December tak ka samay best hai. Monsoon mein landslides ka khatra hota hai, isliye avoid karna behtar hai."
    },
    {
      q: "Nathula Pass ke liye permit kaise milta hai?",
      a: "Nathula Pass ke liye special permit lagta hai jo sirf Indian Citizens ko milta hai. Humare packages mein permit assistance shamil hoti hai."
    },
    {
      q: "Sikkim mein veg food ke options hain?",
      a: "Ji haan! Sikkim mein badhiya veg Momos, Thukpa, aur local organic vegetables milte hain. Restaurants mein North Indian food bhi easily mil jata hai."
    }
  ];

  const filteredPackages = activeFilter === "All" ? packages : packages.filter(pkg => pkg.category === activeFilter);

  const toggleCardExpansion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleScrollToPackages = () => {
    const targetSection = document.getElementById("packages-display");
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Fixed Card Arrow Button Redirect: Redirects directly to /customized with selected package query params
  const handleCardArrowRedirect = (pkg) => {
    const encodedName = encodeURIComponent(pkg.name);
    window.location.href = `/customized?source=card_arrow&id=${pkg.id}&package=${encodedName}&price=${pkg.price}`;
  };

  // General Banner Redirect
  const handleGeneralCustomizedRedirect = () => {
    window.location.href = "/customized?source=cta_banner";
  };

  return (
    <div className="pb-10 md:pb-20 bg-[#f8fafc] font-sans min-h-screen selection:bg-emerald-200 overflow-x-hidden">

      {/* --- HERO SECTION WITH VIDEO BACKGROUND --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-emerald-950">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover brightness-[0.45] scale-105"
            poster="https://images.unsplash.com/photo-1577158658245-396551f5f5c0?q=80&w=2000"
          >
            <source
              src="/sample-5.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-transparent to-emerald-950/30"></div>

        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: "easeOut" }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-4 backdrop-blur-md">
              The Organic Himalayan Soul
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-white mb-4 md:mb-6 tracking-tighter drop-shadow-2xl">
              SIK<span className="text-emerald-400">KIM</span>
            </h1>
            <p className="text-gray-100 text-xs sm:text-sm md:text-2xl max-w-3xl mx-auto font-light italic leading-relaxed">
              Where the clouds embrace the mountains and every path leads to peace.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-8 flex justify-center gap-4"
            >
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 z-10 text-white/50 cursor-pointer hidden md:block"
          onClick={handleScrollToPackages}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      <div id="packages-display" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-20 -mt-10 md:-mt-20">

        {/* --- QUICK INFO BAR --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mb-8 md:mb-10">

          {[
            {
              label: "State",
              val: "100% Organic",
              icon: (
                <Cloud className="w-4 h-4 md:w-5 md:h-5 text-emerald-600" />
              ),
            },
            {
              label: "Peak",
              val: "Kanchenjunga",
              icon: (
                <Mountain className="w-4 h-4 md:w-5 md:h-5 text-emerald-600" />
              ),
            },
            {
              label: "Culture",
              val: "Buddhism",
              icon: (
                <Star className="w-4 h-4 md:w-5 md:h-5 text-emerald-600" />
              ),
            },
            {
              label: "Safety",
              val: "Eco-Friendly",
              icon: (
                <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-emerald-600" />
              ),
            },
          ].map((info, i) => (
            <motion.div
              whileHover={{ y: -2 }}
              key={i}
              className="bg-white px-3 py-3 md:px-4 md:py-4 rounded-xl md:rounded-2xl flex items-center gap-2 md:gap-3 shadow-sm border border-slate-100"
            >
              {/* ICON */}
              <div className="bg-emerald-50 p-2 rounded-lg md:rounded-xl shrink-0">
                {info.icon}
              </div>

              {/* TEXT */}
              <div className="min-w-0">
                <p className="text-[8px] md:text-[9px] uppercase font-black text-slate-400 tracking-wider truncate">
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
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Choose Your <span className="text-emerald-600">Journey</span></h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["All", ...new Set(packages.map((pkg) => pkg.category))].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-6 md:px-10 py-3 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${activeFilter === tab
                    ? "bg-emerald-800 text-white shadow-xl scale-105"
                    : "bg-white text-slate-500 hover:bg-emerald-50 border border-slate-100"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* --- 12 CARDS RESPONSIVE GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {loadingDb && dbTrips.length === 0 ? (
            <div className="col-span-full py-12 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-8 h-8 border-4 border-emerald-800 border-t-transparent rounded-full animate-spin mb-3" />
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
                    className={`group bg-white rounded-[2.5rem] overflow-hidden transition-all duration-300 flex flex-col ${isExpanded ? "ring-2 ring-emerald-600 shadow-2xl scale-[1.01]" : "border border-slate-100 shadow-sm hover:shadow-2xl"
                      }`}
                  >
                    <div className="h-64 relative overflow-hidden">
                      <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-emerald-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                        {pkg.category} Choice
                      </div>
                    </div>

                    <div className="p-8 md:p-10 flex flex-col flex-grow">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-[10px] font-black text-emerald-800 bg-emerald-50 px-4 py-2 rounded-xl">
                          <Clock className="w-3.5 h-3.5 inline mr-1" /> {pkg.days}
                        </span>
                        <div className="flex items-center text-sm font-black">
                          <Star className="w-4 h-4 text-emerald-500 fill-current mr-1" /> {pkg.rating.toFixed(1)}
                        </div>
                      </div>

                      <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-emerald-700 transition-colors h-14 md:h-16 line-clamp-2">
                        {pkg.name}
                      </h3>

                      {/* Smooth Expandable Content Panel */}
                      <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100 my-4" : "grid-rows-[0fr] opacity-0"}`}>
                        <div className="overflow-hidden">
                          <div className="p-4 bg-emerald-50/40 rounded-2xl border border-emerald-100/50 space-y-4">
                            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">{pkg.description}</p>
                            <div className="space-y-2">
                              {pkg.includes && pkg.includes.map((inc, i) => (
                                <div key={i} className="flex items-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-wider">
                                  <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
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
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Package Pricing From</p>
                            <p className="text-2xl md:text-3xl font-black text-slate-900">₹{pkg.price}</p>
                          </div>
                          {/* NOW FIXED: Redirects directly to /customized page with dynamic query details */}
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
                          className={`w-full py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${isExpanded ? "bg-slate-100 text-slate-500" : "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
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

        {/* --- DEDICATED CUSTOMIZED TRIP CALL TO ACTION BANNER --- */}
        <div className="mt-16 md:mt-24 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-[2.5rem] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-10"></div>
          <div className="relative z-10 flex items-center gap-4">
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md hidden sm:block">
              <Sparkles className="w-8 h-8 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl md:text-3xl font-black mb-2 tracking-tight">Apna Trip Apne Hisab Se Design Karo!</h3>
              <p className="text-emerald-200 text-xs md:text-sm font-light max-w-xl">
                Kya aap diye gaye packages se alag customize itinerary, explicit hotels, ya dynamic group adjustments chahte hain?
              </p>
            </div>
          </div>
          <button
            onClick={handleGeneralCustomizedRedirect}
            className="w-full md:w-auto bg-white text-emerald-950 font-black text-xs uppercase tracking-widest px-8 py-4 rounded-2xl hover:bg-emerald-400 hover:text-emerald-950 transition-all duration-300 shadow-lg shrink-0 flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95"
          >
            Create Custom Plan <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* --- TRAVEL GUIDE (FAQ) --- */}
        <div className="mt-16 md:mt-24">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-30"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div>
                <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter">Essential <br /> <span className="text-emerald-500">Travel Guide</span></h2>
                <p className="text-slate-400 font-light leading-relaxed mb-8">Ready to touch the clouds? Read these essential tips before packing.</p>
              </div>
              <div className="lg:col-span-2 space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-white/10 pb-4">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full flex items-center justify-between text-left py-4 hover:text-emerald-400 transition-colors"
                    >
                      <span className="font-bold text-sm md:text-lg pr-6">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === index ? 'rotate-180 text-emerald-500' : ''}`} />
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

export default Sikkim;