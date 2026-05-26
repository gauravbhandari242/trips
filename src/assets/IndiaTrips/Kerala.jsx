import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Clock, Star, ArrowRight,
  Palmtree, Camera, Coffee, ShieldCheck,
  Zap, ChevronDown, Waves,
  ShoppingBag, Sun, Anchor, Heart, Droplets, Leaf,
  ArrowLeft   // ✅ ADD THIS
} from "lucide-react";

const Kerala = () => {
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


  // Added More Cards inside the packages array
  const packages = [
    {
      id: 1,
      name: "Alleppey Houseboat Stay",
      days: "3 Days / 2 Nights",
      price: "12,500",
      rating: 4.9,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Munnar Tea Garden Escape",
      days: "4 Days / 3 Nights",
      price: "10,800",
      rating: 4.8,
      category: "Nature",
      img: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Wayanad Wild Expedition",
      days: "5 Days / 4 Nights",
      price: "18,200",
      rating: 4.7,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1589982841221-7132a249c5e3?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Wayanad Treehouse Experience",
      days: "3 Days / 2 Nights",
      price: "15,400",
      rating: 4.9,
      category: "Nature",
      img: "https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "Varkala Cliffside Yoga & Surf",
      days: "5 Days / 4 Nights",
      price: "14,100",
      rating: 4.8,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  const faqs = [
    {
      q: "Kerala visit karne ka best time kab hai?",
      a: "September se March tak ka samay best hai. Monsoon (June-August) Ayurveda treatments ke liye behtareen maana jata hai."
    },
    {
      q: "Kya Kerala mein veg food mil jayega?",
      a: "Ji haan! Kerala ka traditional 'Sadya' (banana leaf meal) poora veg hota hai aur kaafi swadisht hota hai."
    },
    {
      q: "Houseboat booking ke liye tips?",
      a: "Alleppey (Alappuzha) ya Kumarakom mein houseboat book karte waqt check karein ki wo AC hai ya nahi, aur check-in usually 12 PM hota hai."
    }
  ];

  const filteredPackages = activeFilter === "All" ? packages : packages.filter(pkg => pkg.category === activeFilter);

  const handleCardArrowRedirect = (pkg) => {
    const encodedName = encodeURIComponent(pkg.name);
    window.location.href = `/customized?source=kerala_card&id=${pkg.id}&package=${encodedName}&price=${pkg.price}`;
  };

  return (
    <div className="pb-10 md:pb-20 bg-[#f4f7f4] font-sans min-h-screen selection:bg-emerald-200">

      {/* --- HERO SECTION --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover brightness-[0.5]"
            alt="Kerala Backwaters"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-4 backdrop-blur-md">
              God's Own Country
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-white mb-4 md:mb-6 tracking-tighter drop-shadow-2xl">
              KERA<span className="text-emerald-400">LA</span>
            </h1>
            <p className="text-gray-200 text-xs sm:text-sm md:text-2xl max-w-2xl mx-auto font-light italic leading-relaxed">
              Where serenity flows through the backwaters.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-20 -mt-10 md:-mt-12">

        {/* --- QUICK INFO BAR --- */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-8 md:mb-14">
          {[
            { label: "State", val: "Ayurveda Hub", icon: <Leaf className="w-4 h-4 text-emerald-700" /> },
            { label: "Water", val: "Arabian Sea", icon: <Waves className="w-4 h-4 text-emerald-700" /> },
            { label: "Climate", val: "Tropical", icon: <Sun className="w-4 h-4 text-emerald-700" /> },
            { label: "Safety", val: "Very High", icon: <ShieldCheck className="w-4 h-4 text-emerald-700" /> }
          ].map((info, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -2 }}
              className="bg-white p-3 md:p-4 rounded-xl flex items-center gap-3 shadow-sm border border-emerald-50"
            >
              <div className="bg-emerald-50 p-2 rounded-lg shrink-0">
                {info.icon}
              </div>

              <div className="min-w-0">
                <p className="text-[9px] uppercase font-bold text-slate-400">
                  {info.label}
                </p>
                <p className="text-xs md:text-sm font-semibold text-slate-800 truncate">
                  {info.val}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        {/* --- CULTURE & HERITAGE SECTION --- */}
        <div className="mb-20 md:mb-32 overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute -inset-2 bg-emerald-100 rounded-[3rem] -rotate-3 transition-transform group-hover:rotate-0"></div>
              <img
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000"
                className="relative rounded-[2.5rem] w-full h-[400px] md:h-[600px] object-cover shadow-2xl"
                alt="Kathakali Performance"
              />
              <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl hidden md:block">
                <p className="text-emerald-900 font-black text-2xl">Kathakali</p>
                <p className="text-xs text-slate-500 font-medium">Classical Dance Drama</p>
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-8">
              <div>
                <span className="text-emerald-700 font-black uppercase text-xs tracking-widest">Soul of Kerala</span>
                <h2 className="text-3xl md:text-6xl font-black text-slate-900 mt-2 leading-[0.9]">Vibrant <br /> <span className="text-emerald-600 underline decoration-emerald-200 underline-offset-8">Traditions</span></h2>
              </div>
              <p className="text-slate-500 text-sm md:text-lg leading-relaxed">
                Kerala's culture is a blend of Aryan and Dravidian cultures, with influences from abroad. From the martial art of <strong>Kalaripayattu</strong> to the rhythmic beats of <strong>Chenda Melam</strong>, every moment here is a celebration of life.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {[
                  { title: "Kalaripayattu", desc: "Ancient martial art form.", icon: <Zap className="w-5 h-5" /> },
                  { title: "Onam Sadya", desc: "The grand vegetarian feast.", icon: <Heart className="w-5 h-5" /> },
                  { title: "Snake Boat", desc: "Thrilling backwater races.", icon: <Anchor className="w-5 h-5" /> },
                  { title: "Ayurveda", desc: "Traditional healing & spa.", icon: <Droplets className="w-5 h-5" /> }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-colors">
                    <div className="text-emerald-600 mb-3">{item.icon}</div>
                    <h4 className="font-black text-slate-800 text-sm md:text-base">{item.title}</h4>
                    <p className="text-[10px] md:text-xs text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- PACKAGES SECTION --- */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Curated <span className="text-emerald-700 italic">Experiences</span></h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["All", "Leisure", "Nature", "Adventure"].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${activeFilter === cat ? "bg-emerald-900 text-white shadow-lg" : "bg-white text-slate-500 border border-slate-100"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => (
              <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} key={pkg.id}
                className="group bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100">
                <div className="h-64 relative overflow-hidden">
                  <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {pkg.category}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5 inline mr-1" /> {pkg.days}
                    </span>
                    <div className="flex items-center text-sm font-black text-slate-800">
                      <Star className="w-4 h-4 text-emerald-500 fill-current mr-1" /> {pkg.rating}
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-6 group-hover:text-emerald-700 transition-colors h-[56px] line-clamp-2">{pkg.name}</h3>
                  <div className="flex items-center justify-between pt-6 border-t border-dashed border-slate-100">
                    <div>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Starting Price</p>
                      <p className="text-2xl font-black text-slate-900">₹{pkg.price}</p>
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
                      className="bg-sky-800 hover:bg-emerald-600 text-white p-2.5 md:p-3 rounded-xl transition-all shadow-md"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* --- FAQ / TRAVEL TIPS --- */}
        <div className="mt-20 md:mt-32">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl md:text-5xl font-black text-slate-900">Expert <span className="text-emerald-700 underline decoration-emerald-200 underline-offset-8">Travel Advice</span></h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 md:p-8 flex items-center justify-between text-left hover:bg-emerald-50/20 transition-colors"
                >
                  <span className="font-black text-slate-800 text-sm md:text-lg pr-4 leading-tight">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-emerald-700 transition-transform duration-500 ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 md:px-8 pb-8">
                      <p className="text-slate-500 text-xs md:text-base border-t border-slate-50 pt-4 leading-relaxed font-medium">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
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

export default Kerala;