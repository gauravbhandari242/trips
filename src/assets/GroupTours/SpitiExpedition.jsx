const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import toast from 'react-hot-toast';
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mountain, Star, ArrowRight, Clock,
  Snowflake, ChevronDown,
  Wind, Compass, Eye,
  Utensils, Flame, Coffee, Heart, ArrowLeft
} from "lucide-react";

const SpitiExpedition = () => {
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

  const [selectedFood, setSelectedFood] =
    useState(0);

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

  // Fetch Spiti Packages dynamically from DB
  useEffect(() => {
    const getSpitiTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${_API}/api/trips`);
        const result = await response.json();
        if (result.success) {
          const spitiTrips = result.data.filter(t => 
            (t.location && t.location.toLowerCase().includes("spiti")) ||
            (t.title && t.title.toLowerCase().includes("spiti"))
          );
          setDbTrips(spitiTrips);
        }
      } catch (error) {
        console.error("Error fetching Spiti trips from DB:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    getSpitiTrips();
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

  // --- EXTENDED TO 6 EXPERIENCES CARDS ---//
  const staticPackages = [
    {
      id: 1,
      name: "Winter Spiti Expedition",
      days: "9 Days / 8 Nights",
      price: "28,500",
      rating: 5.0,
      category: "Extreme",
      img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "The Complete Spiti Loop",
      days: "11 Days / 10 Nights",
      price: "32,000",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1581793745862-99f57ae50a2a?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Chandratal Lake Trek",
      days: "6 Days / 5 Nights",
      price: "15,500",
      rating: 4.8,
      category: "Trek",
      img: "https://images.unsplash.com/photo-1617130094254-825595674391?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Pin Parvati Pass Extreme",
      days: "12 Days / 11 Nights",
      price: "42,500",
      rating: 5.0,
      category: "Extreme",
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "Kaza Homestay & Culture Trail",
      days: "7 Days / 6 Nights",
      price: "18,900",
      rating: 4.9,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 6,
      name: "Dhankar Lake Wilderness Trek",
      days: "5 Days / 4 Nights",
      price: "13,200",
      rating: 4.7,
      category: "Trek",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  const dbMapped = dbTrips.map((t) => ({
    id: t._id,
    name: t.title,
    days: t.duration || "Custom",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    rating: 4.8,
    category: t.category === "Weekend" ? "Trek" : t.category === "International" ? "Extreme" : (t.category || "Adventure"),
    img: t.image || t.mainImage || "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop",
    description: t.description || "Authentic expedition to Spiti Valley.",
    includes: ["Hotel Stay", "Sightseeing", "Transfers"]
  }));

  const packages = dbMapped.length > 0 ? dbMapped : staticPackages;

  const foodItems = [
    {
      name: "Spitian Thukpa",
      type: "Hearty Noodle Soup",
      desc: "A warming noodle soup loaded with fresh local vegetables, hand-pulled noodles, and slow-cooked clear broth flavored with local mountain herbs. Perfect for cold desert nights.",
      tags: ["Local Staple", "Best For Winter", "Comfort Food"],
      icon: <Utensils className="w-5 h-5 text-sky-500" />
    },
    {
      name: "Tsampa & Butter Tea",
      type: "Traditional Breakfast",
      desc: "Roasted barley flour (Tsampa) mixed delicately with salty, rich Tibetan butter tea. It provides immense energy and helps high-altitude travelers maintain stamina.",
      tags: ["High Energy", "Monastery Culture"],
      icon: <Coffee className="w-5 h-5 text-amber-600" />
    },
    {
      name: "Chhurpi & Yak Cheese",
      type: "Local Delicacy",
      desc: "Traditional dried cheese made from local Yak milk. It has a uniquely dense texture and smoky flavor, prepared lovingly by shepherd communities during the summer months.",
      tags: ["Rare Find", "Smoky Flavor"],
      icon: <Flame className="w-5 h-5 text-rose-500" />
    }
  ];

  const faqs = [
    {
      q: "Spiti visit karne ka best time kaunsa hai?",
      a: "Road trips ke liye June se September best hai jab Kunzum Pass khula hota hai. Snow lovers ke liye Winter Spiti (Jan-Feb) ek alag hi experience hai."
    },
    {
      q: "Altitude Sickness (AMS) se kaise bachein?",
      a: "Hydrated rahein aur Shimla side se aakar gradual acclimatization karein. Kaza pahunchne se pehle Kamru ya Kalpa mein rukna behtar hai."
    }
  ];

  const filteredPackages = activeFilter === "All" ? packages : packages.filter(pkg => pkg.category === activeFilter);

  return (
    <div className="pb-10 md:pb-20 bg-[#f8fafc] font-sans min-h-screen relative">

      {/* --- HERO SECTION WITH VIDEO --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source
              src="/mixkit-beautiful-sunset-on-a-bay-from-above-4999-hd-ready.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="relative z-20 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-100 text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] mb-6 backdrop-blur-md">
              The Middle Land
            </span>
            <h1 className="text-5xl md:text-[10rem] font-black text-white mb-4 tracking-tighter leading-none drop-shadow-2xl">
              SPI<span className="text-sky-400">TI</span>
            </h1>
            <p className="text-gray-300 text-sm md:text-2xl max-w-3xl mx-auto font-light tracking-wide uppercase italic">
              A Journey Beyond the Clouds
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <ChevronDown className="text-white w-8 h-8 opacity-50" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-20 -mt-12 md:-mt-12">

        {/* --- EXPEDITION STATS (ULTRA COMPACT) --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-8">

          {[
            {
              label: "Altitude",
              val: "12,500 Ft+",
              icon: <Mountain className="w-3.5 h-3.5 text-sky-600" />
            },
            {
              label: "Temp",
              val: "-2°C to 20°C",
              icon: <Snowflake className="w-3.5 h-3.5 text-sky-600" />
            },
            {
              label: "Terrain",
              val: "Cold Desert",
              icon: <Wind className="w-3.5 h-3.5 text-sky-600" />
            },
            {
              label: "Route",
              val: "High Passes",
              icon: <Compass className="w-3.5 h-3.5 text-sky-600" />
            }
          ].map((info, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -2 }}
              className="bg-white p-3 rounded-xl flex flex-col items-center text-center shadow-sm border border-slate-100"
            >
              {/* icon */}
              <div className="bg-sky-50 p-2 rounded-lg mb-2">
                {info.icon}
              </div>

              {/* label */}
              <p className="text-[8px] uppercase font-bold text-slate-400 tracking-wider">
                {info.label}
              </p>

              {/* value */}
              <p className="text-[11px] md:text-sm font-semibold text-slate-900">
                {info.val}
              </p>
            </motion.div>
          ))}
        </div>

        {/* --- CULTURE SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20 md:mb-32">
          <div className="space-y-6 order-2 lg:order-1">
            <span className="text-sky-600 font-black uppercase text-xs tracking-widest flex items-center gap-2">
              <Eye className="w-4 h-4" /> Spiritual Heritage
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">Ancient <br /> <span className="text-sky-600 italic">Monasteries</span></h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Explore Key and Dhankar monasteries, where time stands still. Experience the profound silence of the high Himalayas and the warm hospitality of the Spitian people.
            </p>
            <div className="flex gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-1">
                <h5 className="font-bold text-sky-900">1000+ Years</h5>
                <p className="text-[10px] text-slate-400 uppercase">History of Tabo</p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-1">
                <h5 className="font-bold text-sky-900">Highest</h5>
                <p className="text-[10px] text-slate-400 uppercase">Post Office (Hikkim)</p>
              </div>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <img
              src="/Leh-Ladakh.avif"
              className="rounded-[3rem] w-full h-[400px] md:h-[550px] object-cover shadow-2xl"
              alt="Key Monastery"
            />
          </div>
        </div>

        {/* --- TOURS FILTER --- */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8">Adventure <span className="text-sky-600">Tours</span></h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["All", ...new Set(packages.map((pkg) => pkg.category))].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${activeFilter === tab ? "bg-slate-900 text-white shadow-xl" : "bg-white text-slate-500 border border-slate-100"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* --- EXPANDED 6-CARD RESPONSIVE GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {loadingDb && dbTrips.length === 0 ? (
            <div className="col-span-full py-12 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-8 h-8 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-slate-500 text-sm font-bold">Checking packages...</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg) => (
                <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={pkg.id}
                  className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100 flex flex-col justify-between">
                  <div>
                    <div className="h-64 overflow-hidden relative">
                      <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-110 transition-duration-700" />
                      <div className="absolute top-4 left-4 bg-sky-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                        {pkg.category}
                      </div>
                    </div>
                    <div className="p-8 pb-2">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-bold text-sky-800 bg-sky-50 px-3 py-1 rounded-lg">
                          <Clock className="w-3 h-3 inline mr-1" /> {pkg.days}
                        </span>
                        <span className="text-sm font-black"><Star className="w-4 h-4 text-sky-500 inline fill-current" /> {pkg.rating}</span>
                      </div>
                      <h3 className="text-xl font-black mb-4 text-slate-900 line-clamp-2 min-h-[3.5rem] group-hover:text-sky-600 transition-colors">{pkg.name}</h3>
                    </div>
                  </div>

                  <div className="p-8 pt-0">
                    <div className="flex items-center justify-between pt-6 border-t border-dashed">
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Starting From</p>
                        <p className="text-2xl font-black text-slate-900">₹{pkg.price}</p>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedTrip({
                            ...pkg,
                            image: pkg.img,
                            details: pkg.description || "Beautiful expedition to Spiti.",
                          });
                          setShowBookingPage(true);
                        }}
                        className="bg-sky-800 hover:bg-emerald-600 text-white p-2.5 md:p-3 rounded-xl transition-all shadow-md"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>

                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* --- SPITI HIMALAYAN FOOD SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 py-12 border-t border-b border-slate-100">
          <div className="lg:col-span-5 space-y-6">
            <span className="flex items-center gap-2 text-sky-600 font-bold uppercase text-[10px] tracking-[0.3em]">
              <Utensils className="w-4 h-4" /> Mountain Cuisines
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Flavors of <br /><span className="text-sky-600 italic font-light">The Cold Desert</span>
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed font-medium">
              Spitian food is distinctively simple, organic, and designed to provide comfort in freezing sub-zero climates. Enjoy authentic traditional flavors of the high altitude loops.
            </p>

            {/* Food Menu Interactive Tabs */}
            <div className="space-y-3 pt-2">
              {foodItems.map((food, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setSelectedFood(idx)}
                  onClick={() => setSelectedFood(idx)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border flex items-center justify-between ${selectedFood === idx
                    ? "bg-white border-sky-100 shadow-xl shadow-sky-900/5 translate-x-2"
                    : "bg-transparent border-transparent text-slate-400 hover:text-slate-700"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${selectedFood === idx ? 'bg-sky-50' : 'bg-slate-100'}`}>
                      {food.icon}
                    </div>
                    <div>
                      <h4 className={`text-sm font-black ${selectedFood === idx ? 'text-slate-900' : 'text-slate-500'}`}>{food.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">{food.type}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Food Card Content Display */}
          <div className="lg:col-span-7 bg-slate-900 rounded-[3.5rem] p-8 md:p-14 relative overflow-hidden min-h-[380px] flex flex-col justify-between text-white shadow-2xl">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFood}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap gap-2">
                  {foodItems[selectedFood].tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-wider text-sky-400 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-1">
                  <h3 className="text-3xl md:text-4xl font-black tracking-tight">{foodItems[selectedFood].name}</h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 italic">{foodItems[selectedFood].type}</p>
                </div>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium pt-2">
                  {foodItems[selectedFood].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-6 border-t border-white/10 flex items-center gap-3 text-xs text-slate-400 font-medium">
              <Heart className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
              <span>Served raw and fresh across homestays in Kaza & Kibber.</span>
            </div>
          </div>
        </div>

        {/* --- FAQ SECTION --- */}
        <div className="max-w-3xl mx-auto mt-20">
          <h2 className="text-3xl font-black text-center mb-12">Essential <span className="text-sky-600">Travel Info</span></h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full p-6 flex items-center justify-between text-left">
                  <span className="font-bold text-slate-800">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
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

export default SpitiExpedition;