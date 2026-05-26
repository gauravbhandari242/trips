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
  Sun,
  Compass,
  Utensils,
  Wind,
} from "lucide-react";

const Ladakh = () => {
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
  
  
  // Expanded to 6 Premium Unique Cards Data Model
  const packages = [
    {
      id: 1,
      name: "Pangong Lake Camping",
      days: "6 Days / 5 Nights",
      price: "24,500",
      rating: 5.0,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1544085311-11a028465b0c?q=80&w=1000&auto=format&fit=crop",
      description: "Camp right next to the world's highest saltwater lake. Witness surreal stars under pollution-free clear skies.",
      includes: ["Premium Lakeside Tents", "Inner Line Permits Included", "Astronomy Night Telescope View"]
    },
    {
      id: 2,
      name: "Leh Heritage & Culture",
      days: "4 Days / 3 Nights",
      price: "18,900",
      rating: 4.8,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?q=80&w=1000&auto=format&fit=crop",
      description: "Explore centuries-old monasteries, absolute royal palace corridors, and enjoy organic culinary walks in Leh Old Town.",
      includes: ["Leh Palace Heritage Entry", "Local Monastic Village Guide", "Traditional Bhoti Craft Workshop"]
    },
    {
      id: 3,
      name: "Nubra Valley Safari",
      days: "5 Days / 4 Nights",
      price: "21,000",
      rating: 4.9,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1626082896492-766af4eb6501?q=80&w=1000&auto=format&fit=crop",
      description: "Drive across Khardung La Pass into high altitude sand dunes. Ride double-humped camels and sleep under luxury glamping setups.",
      includes: ["Khardung La Top Transit", "Bactrian Camel Ride Pass", "Luxury Valley View Eco-Resort"]
    },
    {
      id: 4,
      name: "Tso Moriri Lakeshore Expedition",
      days: "6 Days / 5 Nights",
      price: "26,800",
      rating: 4.9,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1614090699945-8889146059e3?q=80&w=1000&auto=format&fit=crop",
      description: "Travel deeper into the Changthang plains to discover a massive, crystal-clear sanctuary home to rare migratory birds and nomadic tribes.",
      includes: ["Luxury Lakeside Geodesic Domes", "Changpa Nomadic Village Interaction", "Wildlife Spotting Permits"]
    },
    {
      id: 5,
      name: "Chadar Frozen River Trek",
      days: "9 Days / 8 Nights",
      price: "38,500",
      rating: 5.0,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1000&auto=format&fit=crop",
      description: "An ultimate winter thrill. Walk on the thick sheet of frozen Zanskar River flanked by giant frozen waterfalls and sub-zero ice caves.",
      includes: ["ALTOA Certified Trek Leads", "Extreme Cold Arctic Sleeping Bags", "Full Medical & Oxygen Support Backup"]
    },
    {
      id: 6,
      name: "Sham Valley Apricot Trail",
      days: "5 Days / 4 Nights",
      price: "16,500",
      rating: 4.7,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop",
      description: "A gentle walking trail ideal for families. Walk through sprawling green barley fields and traditional blooming apricot orchards.",
      includes: ["Traditional Village Homestays", "Magnetic Hill Gravity Demo Stop", "Fresh Farm-to-Table Organic Meals"]
    }
  ];

  const faqs = [
    {
      q: "Leh pahunchne ke baad pehle din kya karna chahiye?",
      a: "Pehle 24-48 ghante sirf rest karna chahiye. Ise Acclimatization kehte hain, jo high altitude par body ko oxygen level ke hisaab se adjust karne mein madad karta hai."
    },
    {
      q: "Kya Ladakh ke liye Inner Line Permit (ILP) zaroori hai?",
      a: "Ji haan, Nubra Valley aur Pangong Lake jaise areas ke liye ILP zaroori hai. Ye online ya Leh DC office se liya ja sakta hai."
    },
    {
      q: "Ladakh trip ke liye packing mein kya rakhein?",
      a: "Vahan mausam palak jhapakte badalta hai. Isliye layers mein kapde pehnein—thermals, fleece, aur ek heavy windproof jacket zaroori hai."
    }
  ];

  const filteredPackages = activeFilter === "All" ? packages : packages.filter(pkg => pkg.category === activeFilter);

  const toggleCardExpansion = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleCardArrowRedirect = (pkg) => {
    const encodedName = encodeURIComponent(pkg.name);
    window.location.href = `/customized?source=ladakh_card&id=${pkg.id}&package=${encodedName}&price=${pkg.price}`;
  };

  return (
    <div className="pb-10 md:pb-20 bg-[#fafaf9] font-sans min-h-screen selection:bg-orange-200 overflow-x-hidden">

      {/* --- HERO SECTION --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover brightness-[0.6]"
            alt="Ladakh Landscape"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-200 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-4 backdrop-blur-md">
              The Land of High Passes
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-white mb-4 md:mb-6 tracking-tighter drop-shadow-2xl">
              LADA<span className="text-orange-500">KH</span>
            </h1>
            <p className="text-gray-200 text-xs sm:text-sm md:text-2xl max-w-2xl mx-auto font-light italic leading-relaxed">
              Julley! Discover the untouched beauty of the Himalayas.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-20 -mt-8 md:-mt-16">

        {/* --- QUICK INFO BAR --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mb-8 md:mb-12">

          {[
            {
              label: "Best Time",
              val: "May - Sept",
              icon: (
                <Sun className="w-4 h-4 md:w-5 md:h-5 text-orange-600" />
              ),
            },
            {
              label: "Vibe",
              val: "Spiritual",
              icon: (
                <Compass className="w-4 h-4 md:w-5 md:h-5 text-orange-600" />
              ),
            },
            {
              label: "Altitude",
              val: "11,000+ ft",
              icon: (
                <Mountain className="w-4 h-4 md:w-5 md:h-5 text-orange-600" />
              ),
            },
            {
              label: "Alert",
              val: "AMS Care",
              icon: (
                <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-orange-600" />
              ),
            },
          ].map((info, i) => (
            <motion.div
              whileHover={{ y: -3 }}
              key={i}
              className="bg-white px-3 py-3 md:px-4 md:py-4 rounded-xl md:rounded-2xl flex items-center gap-2 md:gap-3 shadow-md border border-slate-100"
            >

              {/* ICON */}
              <div className="bg-orange-50 p-2 rounded-lg md:rounded-xl shrink-0">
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

        {/* --- HIGH END TASTE OF LADAKH (FOOD SECTION) --- */}
        <div className="mb-16 md:mb-24 bg-gradient-to-br from-amber-50/70 to-orange-50/40 p-8 md:p-14 rounded-[2.5rem] border border-orange-100/60 shadow-inner">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="flex items-center gap-2 text-orange-800 text-[10px] uppercase font-black tracking-widest bg-orange-100 w-max px-3 py-1 rounded-full mb-3">
                <Utensils className="w-3.5 h-3.5" /> Culinary Delights
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">Taste Of <span className="text-orange-600">The Himalayas</span></h2>
            </div>
            <p className="text-slate-500 font-medium text-xs md:text-sm max-w-md leading-relaxed">
              Ladakh ka khana sirf pet nahi bharta, high-altitude thand me aapki body ko thermal warmth aur unmatched energy bhi deta hai.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Thukpa & Mokmoks", desc: "Handmade comfort flat noodles dipped in hot local vegetable broth paired with perfectly steamed momos.", label: "Hot Comfort" },
              { title: "Ladakhi Khambir", desc: "Thick crust, freshly wood-fired pan baked traditional local whole wheat bread best served fresh with apricot jam.", label: "Freshly Baked" },
              { title: "Gur-Gur Cha", desc: "Traditional pink Himalayan salted butter tea churned to protect skin from deep high-altitude dryness.", label: "Hydration Guard" },
              { title: "Skyu Dumplings", desc: "Thumb-sized wheat dough dumplings slow-simmered in rich local root-vegetable stew dishes.", label: "Heritage Meal" }
            ].map((food, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
                <span className="text-[9px] font-bold text-orange-600 tracking-wider block mb-2 uppercase">{food.label}</span>
                <h4 className="text-base md:text-lg font-black text-slate-800 mb-2">{food.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed font-light">{food.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- FILTER TABS --- */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-10 md:mb-12">
          {["All", "Adventure", "Leisure", "Luxury"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-5 md:px-8 py-2 md:py-3 rounded-xl md:rounded-2xl text-[9px] md:text-[11px] font-black transition-all uppercase tracking-widest ${activeFilter === tab
                ? "bg-orange-600 text-white shadow-lg shadow-orange-200 scale-105"
                : "bg-white text-slate-500 hover:bg-orange-50 border border-slate-100 shadow-sm"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* --- 6 CARDS RESPONSIVE GRID --- */}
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
                  key={pkg.id}
                  className={`group bg-white rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden transition-all duration-500 flex flex-col ${isExpanded ? "ring-2 ring-orange-600 shadow-2xl scale-[1.01]" : "border border-slate-100 shadow-sm hover:shadow-2xl"
                    }`}
                >
                  <div className="h-48 sm:h-64 relative overflow-hidden">
                    <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-orange-600 text-white px-3 py-1 md:px-4 md:py-1.5 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-widest">
                      {pkg.category} Choice
                    </div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-center mb-4 md:mb-6">
                      <span className="text-[9px] md:text-[11px] font-black text-orange-800 bg-orange-50 px-3 py-1.5 md:px-4 md:py-2 rounded-lg md:rounded-xl">
                        <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 inline mr-1 mb-0.5" /> {pkg.days}
                      </span>
                      <div className="flex items-center text-xs md:text-sm font-black text-slate-800">
                        <Star className="w-3.5 h-3.5 md:w-4 md:h-4 text-orange-500 fill-current mr-1" /> {pkg.rating}
                      </div>
                    </div>

                    <h3 className="text-lg md:text-xl font-black text-slate-900 mb-4 md:mb-6 leading-tight group-hover:text-orange-700 transition-colors h-12 line-clamp-2">
                      {pkg.name}
                    </h3>

                    {/* Smooth Micro-Expandable details panel */}
                    <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100 my-4" : "grid-rows-[0fr] opacity-0"}`}>
                      <div className="overflow-hidden">
                        <div className="p-4 bg-orange-50/30 rounded-2xl border border-orange-100/40 space-y-3">
                          <p className="text-slate-500 text-xs leading-relaxed">{pkg.description}</p>
                          <div className="space-y-1.5">
                            {pkg.includes?.map((inc, index) => (
                              <div key={index} className="flex items-center gap-2 text-[9px] font-black text-slate-700 uppercase tracking-wide">
                                <CheckCircle2 size={12} className="text-orange-600 shrink-0" />
                                {inc}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-col gap-3 pt-4 border-t border-dashed border-slate-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[8px] md:text-[10px] text-slate-400 font-black uppercase tracking-widest">Starting At</p>
                          <p className="text-xl md:text-2xl font-black text-slate-900">₹{pkg.price}</p>
                        </div>
                        {/* Dynamic Arrow Action - Triggers URL Redirection */}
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
                        className={`w-full py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 ${isExpanded ? "bg-slate-100 text-slate-500" : "bg-orange-50 text-orange-900 hover:bg-orange-100"
                          }`}
                      >
                        {isExpanded ? "Hide Details" : "View Details"}
                        <ChevronDown size={12} className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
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
            <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-2 md:mb-4">Travel <span className="text-orange-700">Expertise</span></h2>
            <p className="text-xs md:text-base text-slate-500 font-medium">Ladakh ki kathin raahon ke liye zaroori tips.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 md:space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-5 md:p-8 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-black text-slate-800 text-sm md:text-lg pr-4 leading-snug">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 md:w-5 md:h-5 text-orange-700 shrink-0 transition-transform duration-500 ${openFaq === index ? 'rotate-180' : ''}`} />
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
            { title: "Pangong Lake", desc: "Experience the mesmerizing blue water that changes color with the sun.", icon: <Wind className="w-5 h-5 md:w-6 md:h-6" /> },
            { title: "Shanti Stupa", desc: "A symbol of peace with a 360-degree panoramic view of Leh city.", icon: <Star className="w-5 h-5 md:w-6 md:h-6" /> },
            { title: "Magnet Hill", desc: "Defy gravity at the spot where vehicles seem to roll uphill.", icon: <Zap className="w-5 h-5 md:w-6 md:h-6" /> }
          ].map((item, i) => (
            <motion.div
              whileHover={{ scale: 1.02 }}
              key={i}
              className="bg-slate-900 text-white p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] shadow-xl"
            >
              <div className="bg-orange-600 w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-xl md:rounded-2xl mb-4 md:mb-8">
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

export default Ladakh;