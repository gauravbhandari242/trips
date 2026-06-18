const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, Heart, Share2, MapPin, Calendar, Clock, Users, Coffee, Camera, Tent, Plane, Bus, CheckCircle2, CloudRain, Leaf, ChevronRight, Utensils, Flame, ArrowLeft, Droplets, Music } from "lucide-react";
import toast from 'react-hot-toast';
import { useRazorpay } from '../../hooks/useRazorpay';


const MeghalayaAdventure = () => {
  const [activeTab, setActiveTab] =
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

  // Fetch Meghalaya Packages dynamically from DB
  useEffect(() => {
    const getMeghalayaTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${_API}/api/trips`);
        const result = await response.json();
        if (result.success) {
          const meghalayaTrips = result.data.filter(t => 
            (t.location && t.location.toLowerCase().includes("meghalaya")) ||
            (t.title && t.title.toLowerCase().includes("meghalaya"))
          );
          setDbTrips(meghalayaTrips);
        }
      } catch (error) {
        console.error("Error fetching Meghalaya trips from DB:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    getMeghalayaTrips();
  }, []);

  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  const { displayRazorpay } = useRazorpay();

  const handleBooking = async (e) => {
    e.preventDefault();
    if (isSubmitting.current) return;

    if (!bookingData.fullName || !bookingData.email || !bookingData.phone || !bookingData.travelDate) {
      toast.error("Please fill all required fields");
      return;
    }

    isSubmitting.current = true;

    try {
      const tripPriceValue = parseFloat(selectedTrip.price.replace(/,/g, ''));
      
      const orderRes = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/razorpay/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: tripPriceValue })
      });
      const orderData = await orderRes.json();

      if (!orderData.success) {
        toast.error("Could not initiate payment");
        isSubmitting.current = false;
        return;
      }

      displayRazorpay({
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        order_id: orderData.order.id,
        description: selectedTrip.name || selectedTrip.title,
        prefill: {
          name: bookingData.fullName,
          email: bookingData.email,
          contact: bookingData.phone
        },
        onSuccess: async (response) => {
          try {
            const verifyRes = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/razorpay/verify-payment`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              })
            });
            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              const bookingRes = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/bookings`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...bookingData,
                  tripName: selectedTrip.name || selectedTrip.title,
                  tripPrice: selectedTrip.price,
                  tripLocation: selectedTrip.category,
                  paymentId: verifyData.paymentId,
                  orderId: verifyData.orderId,
                  paymentStatus: 'Paid'
                }),
              });

              if (bookingRes.ok) {
                toast.success("Payment Successful & Booking Confirmed!");
                setBookingData({ fullName: "", email: "", phone: "", travelDate: "", message: "" });
                setShowBookingPage(false);
                setSelectedTrip(null);
              } else {
                toast.error("Booking failed to save after payment.");
              }
            } else {
              toast.error("Payment verification failed!");
            }
          } catch (err) {
            toast.error("Verification Error");
          } finally {
            isSubmitting.current = false;
          }
        },
        onFailure: (error) => {
          toast.error(error.description || "Payment Failed");
          isSubmitting.current = false;
        }
      });
      
    } catch (error) {
      console.log("Booking Error:", error);
      toast.error("Server Error");
      isSubmitting.current = false;
    }
  };


  // --- EXTENDED PACKAGES CARDS DATA ---
  const staticPackages = [
    {
      id: 1,
      title: "Caving & Canyoning Expedition",
      duration: "6 Days / 5 Nights",
      price: "18,900",
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1502462041640-b3d7e50d0662?q=80&w=1000",
      rating: 4.9
    },
    {
      id: 2,
      title: "Root Bridge & Bamboo Trek",
      duration: "5 Days / 4 Nights",
      price: "14,500",
      category: "Nature",
      img: "https://images.unsplash.com/photo-1629131665406-037145785f83?q=80&w=1000",
      rating: 5.0
    },
    {
      id: 3,
      title: "Backpacking across the Clouds",
      duration: "7 Days / 6 Nights",
      price: "22,000",
      category: "Backpacking",
      img: "https://images.unsplash.com/photo-1545562083-a600704fa487?q=80&w=1000",
      rating: 4.8
    },
    {
      id: 4,
      title: "Shillong & Jaintia Hills Leisure",
      duration: "5 Days / 4 Nights",
      price: "16,200",
      category: "Backpacking",
      img: "https://images.unsplash.com/photo-1562155618-e1a8bc2eb04f?q=80&w=1000",
      rating: 4.7
    },
    {
      id: 5,
      title: "Dawki Scuba & Crystal River Trail",
      duration: "4 Days / 3 Nights",
      price: "13,800",
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000",
      rating: 4.9
    },
    {
      id: 6,
      title: "Mawphlang Sacred Forest Retreat",
      duration: "6 Days / 5 Nights",
      price: "19,500",
      category: "Nature",
      img: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1000",
      rating: 4.9
    }
  ];

  const dbMapped = dbTrips.map((t) => ({
    id: t._id,
    title: t.title,
    duration: t.duration || "Custom",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    category: t.category === "Weekend" ? "Adventure" : t.category === "International" ? "Backpacking" : (t.category || "Nature"),
    img: t.image || t.mainImage || "https://images.unsplash.com/photo-1545562083-a600704fa487?q=80&w=1000",
    rating: 4.8,
    description: t.description || "Incredible journey to Meghalaya."
  }));

  const packages = dbMapped.length > 0 ? dbMapped : staticPackages;

  // --- LOCAL FOOD DATA OBJECTS ---
  const foodItems = [
    {
      name: "Jadoh",
      type: "Signature Khasi Rice",
      desc: "A rich, aromatic red rice dish cooked with premium local herbs, traditional spices, and flavorful stock. It's the ultimate staple comfort food of Meghalaya.",
      tags: ["Authentic", "Must Try", "Spicy Lint"],
      icon: <Flame className="w-5 h-5 text-amber-500" />
    },
    {
      name: "Dohneiiong",
      type: "Pork in Black Sesame",
      desc: "A stunning delicacy featuring tender pieces cooked in a thick, glossy paste of roasted black sesame seeds and local green chillies.",
      tags: ["Rich Flavor", "Tribal Special"],
      icon: <Utensils className="w-5 h-5 text-emerald-500" />
    },
    {
      name: "Nakam Bitchi",
      type: "Garo Hot Soup",
      desc: "A fiery and nutritious soup preferred by the Garo tribe, prepared using special dry-smoked fish and heavily seasoned with locally grown red hot peppers.",
      tags: ["Hot & Spicy", "Winter Shield"],
      icon: <Coffee className="w-5 h-5 text-rose-500" />
    }
  ];

  const filteredPackages = activeTab === "All" ? packages : packages.filter(p => p.category === activeTab);

  return (
    <div className="bg-[#fcfdfd] font-sans overflow-x-hidden min-h-screen">

      {/* --- HERO SECTION WITH VIDEO --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/45 z-10" />
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1545562083-a600704fa487?q=80&w=2000"
          >
            <source src="/mixkit-waterfall-in-forest-2213-hd-ready.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="px-5 py-2 rounded-full bg-emerald-500/30 text-emerald-100 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] backdrop-blur-sm border border-white/10 shadow-lg shadow-emerald-900/20">
              Abode of the Clouds
            </span>
            <h1 className="text-4xl md:text-9xl font-black text-white mt-6 mb-4 tracking-tight drop-shadow-2xl">
              MEGHALAY<span className="text-emerald-400">A</span>
            </h1>
            <p className="text-gray-100 text-sm md:text-xl font-medium tracking-wide max-w-2xl mx-auto drop-shadow-md opacity-90">
              Walk through the living bridges and emerald waters of the wettest place on Earth.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-20">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* --- QUICK STATS (ULTRA COMPACT) --- */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-12 -mt-8 relative z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">

          {[
            { label: "Waterfalls", val: "100+", icon: <Droplets className="w-4 h-4 text-emerald-500" /> },
            { label: "Bridges", val: "Root", icon: <Leaf className="w-4 h-4 text-emerald-500" /> },
            { label: "Season", val: "All Year", icon: <CloudRain className="w-4 h-4 text-emerald-500" /> },
            { label: "Town", val: "Mawlynnong", icon: <MapPin className="w-4 h-4 text-emerald-500" /> }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -2 }}
              className="bg-white p-2 sm:p-3 rounded-xl shadow-sm border border-emerald-50 flex flex-col items-center text-center"
            >
              <div className="mb-1">{stat.icon}</div>

              <p className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase">
                {stat.label}
              </p>

              <p className="text-xs sm:text-sm font-black text-slate-800">
                {stat.val}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- CULTURE SECTION --- */}
      <section className="py-20 md:py-32 max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative group">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-50 group-hover:bg-emerald-200 transition-colors"></div>
            <img
              src="/pexels-noor-din-36749271-34165916.jpg"
              className="rounded-[3rem] w-full h-[450px] md:h-[600px] object-cover shadow-2xl relative z-10 transform group-hover:scale-[1.01] transition-transform duration-500"
              alt="Tribal Culture"
            />
            <div className="absolute -bottom-6 -right-6 bg-emerald-900 text-white p-8 rounded-[2rem] hidden md:block z-20 shadow-xl">
              <p className="text-3xl font-black italic tracking-tighter">Matrilineal</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-200 mt-1">Society Structure</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <span className="flex items-center gap-2 text-emerald-600 font-bold uppercase text-[10px] tracking-[0.3em]">
                <Music className="w-4 h-4" /> Tribal Heritage
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
                Soul of the <br /> <span className="text-emerald-500 italic font-light">Hill Tribes</span>
              </h2>
            </div>

            <p className="text-slate-500 text-lg leading-relaxed font-medium opacity-90">
              Meghalaya's culture is as lush as its landscapes. Home to the <span className="text-slate-900 font-extrabold">Khasi, Jaintia, and Garo tribes</span>, it is one of the few places in the world following a matrilineal system.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Music & Festivals", desc: "Wangala & Nongkrem celebrations.", icon: <Star className="w-5 h-5 text-emerald-500" /> },
                { title: "Sustainable Living", desc: "Mawlynnong: Asia's cleanest village.", icon: <Leaf className="w-5 h-5 text-emerald-500" /> },
                { title: "Artisans", desc: "Bamboo craft & traditional weaving.", icon: <Users className="w-5 h-5 text-emerald-500" /> },
                { title: "Eco-Spirituality", desc: "Sacred groves of Mawphlang.", icon: <CloudRain className="w-5 h-5 text-emerald-500" /> }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start p-5 bg-white rounded-2xl hover:shadow-xl hover:border-emerald-100 transition-all border border-slate-50 group">
                  <div className="mt-1 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- EXPLORE PACKAGES (6-CARD GRID) --- */}
      <section className="bg-slate-50/50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900">Curated <span className="text-emerald-500 italic font-light">Experiences</span></h2>
              <p className="text-slate-500 max-w-lg font-medium">From hidden waterfalls to deep limestone caves, choose your adventure.</p>
            </div>
            <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-full">
              {["All", ...new Set(packages.map((pkg) => pkg.category))].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === tab
                      ? "bg-white text-emerald-600 shadow-md scale-105"
                      : "text-slate-400 hover:text-slate-600"
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loadingDb && dbTrips.length === 0 ? (
              <div className="col-span-full py-12 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-slate-500 text-sm font-bold">Checking packages...</p>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredPackages.map((pkg) => (
                  <motion.div
                    key={pkg.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -6 }}
                    className="group bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-72 overflow-hidden relative">
                        <img src={pkg.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={pkg.title} />
                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest text-emerald-700 shadow-sm">
                          {pkg.category}
                        </div>
                      </div>
                      <div className="p-8 pb-2">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-emerald-500" /> {pkg.duration}
                          </span>
                          <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full">
                            <Star className="w-3 h-3 text-emerald-600 fill-current" />
                            <span className="text-xs font-black text-emerald-700">{pkg.rating}</span>
                          </div>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-4 leading-tight group-hover:text-emerald-600 transition-colors line-clamp-2 min-h-[3.5rem]">
                          {pkg.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-8 pt-0">
                      <div className="flex items-center justify-between pt-5 border-t border-slate-100">
                        <div>
                          <p className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">Per Person Cost</p>
                          <p className="text-2xl font-black text-slate-900 tracking-tighter">₹{pkg.price}</p>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedTrip({
                              ...pkg,
                              image: pkg.img,
                              details: pkg.description || pkg.title,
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
        </div>
      </section>

      {/* --- NEW SECTION: TRIBAL FOOD & FLAVORS SECTION --- */}
      <section className="py-20 md:py-32 max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-5 space-y-6">
            <span className="flex items-center gap-2 text-emerald-600 font-bold uppercase text-[10px] tracking-[0.3em]">
              <Utensils className="w-4 h-4" /> Culinary Journeys
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Flavors of the <br /><span className="text-emerald-500 italic font-light">Cloud Kitchens</span>
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed font-medium">
              Khasi and Garo food habits are completely intertwined with nature. Simple, clean components cooked over slow firewood give it a distinct smoky aroma.
            </p>

            {/* Vertical Tab Selectors */}
            <div className="space-y-3 pt-4">
              {foodItems.map((food, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setSelectedFood(index)}
                  onClick={() => setSelectedFood(index)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border flex items-center justify-between ${selectedFood === index
                      ? "bg-white border-emerald-100 shadow-xl shadow-emerald-900/5 translate-x-2"
                      : "bg-transparent border-transparent text-slate-400 hover:text-slate-700"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${selectedFood === index ? 'bg-emerald-50' : 'bg-slate-100'}`}>
                      {food.icon}
                    </div>
                    <div>
                      <h4 className={`text-sm font-black ${selectedFood === index ? 'text-slate-900' : 'text-slate-500'}`}>{food.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">{food.type}</p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${selectedFood === index ? 'text-emerald-500 translate-x-1' : 'text-slate-300'}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Food Showcase Display Panel */}
          <div className="lg:col-span-7 bg-slate-950 rounded-[3.5rem] p-8 md:p-14 relative overflow-hidden min-h-[420px] flex flex-col justify-between text-white shadow-2xl">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFood}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap gap-2">
                  {foodItems[selectedFood].tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl md:text-5xl font-black tracking-tight">{foodItems[selectedFood].name}</h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 italic">{foodItems[selectedFood].type}</p>
                </div>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium pt-2 max-w-xl">
                  {foodItems[selectedFood].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-8 border-t border-white/10 flex items-center gap-3 text-xs text-slate-400 font-medium">
              <Heart className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
              <span>Served authentic with homegrown bamboo-shoot pickles.</span>
            </div>
          </div>

        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 px-4 md:pb-32">
        <div className="max-w-6xl mx-auto bg-slate-950 rounded-[4rem] p-10 md:p-24 relative overflow-hidden text-center shadow-3xl shadow-emerald-900/20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/5 rounded-full blur-[80px] -ml-40 -mb-40"></div>
          <div className="relative z-10 space-y-10">
            <h2 className="text-4xl md:text-7xl font-black text-white leading-[1.1] tracking-tight">
              Ready to get <span className="text-emerald-400 italic font-light">Drenched</span> <br /> in the Adventure?
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg">Join our next batch and explore the mystical caves and canyons of the Northeast.</p>
            <button className="bg-emerald-500 text-slate-950 font-black px-14 py-6 rounded-2xl uppercase text-[11px] tracking-[0.2em] hover:bg-emerald-400 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-emerald-500/40">
              Check Batch Details
            </button>
          </div>
        </div>
      </section>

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
                  <h1 className="text-lg sm:text-2xl font-black text-slate-900 leading-tight">
                    {selectedTrip.name || selectedTrip.title}
                  </h1>

                  <p className="uppercase tracking-widest text-emerald-600 text-[10px] font-black mt-1">
                    {selectedTrip.duration}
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

export default MeghalayaAdventure;