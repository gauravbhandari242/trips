import toast from 'react-hot-toast';
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Star,
  ArrowRight,
  ArrowLeft,
  Palmtree,
  Camera,
  ShieldCheck,
  ChevronDown,
  Waves,
  Music,
  Bike,
  Anchor
} from "lucide-react";

const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Goa = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showBookingPage, setShowBookingPage] = useState(false);
  const [dbTrips, setDbTrips] = useState([]);
  const [loadingDb, setLoadingDb] = useState(true);

  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    message: "",
  });

  const isSubmitting = useRef(false);

  // Fetch Goa Trips dynamically from MongoDB Database
  useEffect(() => {
    const getGoaTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${_API}/api/trips`);
        const result = await response.json();
        if (result.success) {
          // Filter trips where location or title contains "Goa" (case-insensitive)
          const goaTrips = result.data.filter(t => 
            (t.location && t.location.toLowerCase().includes("goa")) ||
            (t.title && t.title.toLowerCase().includes("goa"))
          );
          setDbTrips(goaTrips);
        }
      } catch (error) {
        console.error("Error fetching Goa trips from DB:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    getGoaTrips();
  }, []);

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
        `${_API}/api/bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...bookingData,
            tripName: selectedTrip.name,
            tripPrice: selectedTrip.price,
            tripLocation: selectedTrip.category,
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
        toast.error(data.message || "Booking Failed");
      }
    } catch (error) {
      console.log("Booking Error:", error);
      toast.error("Server Error");
    } finally {
      isSubmitting.current = false;
    }
  };

  // Hardcoded premium static packages for Goa
  const staticPackages = [
    {
      id: "static-1",
      name: "North Goa Party & Beach",
      days: "3 Days / 2 Nights",
      price: "7,500",
      rating: 4.7,
      category: "Party",
      img: "https://images.unsplash.com/photo-1512789172734-7b79f18f733f?q=80&w=1000&auto=format&fit=crop",
      description: "Experience the vibrant party life of North Goa with beachside celebrations and scenic coastal tours."
    },
    {
      id: "static-2",
      name: "South Goa Peaceful Retreat",
      days: "5 Days / 4 Nights",
      price: "14,000",
      rating: 4.9,
      category: "Leisure",
      img: "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=1000&auto=format&fit=crop",
      description: "Relax on pristine white-sand beaches, visit ancient churches, and enjoy Portuguese heritage."
    },
    {
      id: "static-3",
      name: "Luxury Yacht & Villa Stay",
      days: "4 Days / 3 Nights",
      price: "28,500",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?q=80&w=1000&auto=format&fit=crop",
      description: "Indulge in a premium private villa stay coupled with a luxury yacht cruising experience in Goa."
    }
  ];

  // Map dynamic database packages beautifully!
  const dbMapped = dbTrips.map((t) => ({
    id: t._id,
    name: t.title,
    days: t.duration || "Custom",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    rating: 4.8,
    category: t.category === "Weekend" ? "Leisure" : t.category === "International" ? "Luxury" : (t.category || "Party"),
    img: t.image || t.mainImage || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1000&auto=format&fit=crop",
    description: t.description || "Beautiful expedition to Goa."
  }));

  // Combine static and dynamic database packages
  const packages = dbMapped.length > 0 ? dbMapped : staticPackages;

  const faqs = [
    {
      q: "Goa visit karne ka sabse accha samay kab hai?",
      a: "November se February tak mausam suhana hota hai aur sari parties on rehti hain. Agar aap kam budget aur shanti chahte hain, toh Monsoon (July-Sept) bhi try kar sakte hain."
    },
    {
      q: "North Goa aur South Goa mein kya farak hai?",
      a: "North Goa nightlife, water sports aur bheed-bhaad ke liye jana jata hai. South Goa apne clean white-sand beaches aur shanti ke liye famous hai."
    },
    {
      q: "Kya Goa mein scooty rent pe lena safe hai?",
      a: "Ji haan, scooty sabse best option hai. Bas dhyan rakhein ki aapke paas valid Driving License ho aur helmet zaroori hai."
    }
  ];

  const filteredPackages = activeFilter === "All" ? packages : packages.filter(pkg => pkg.category === activeFilter);

  return (
    <div className="pb-10 md:pb-20 bg-[#fffdf5] font-sans min-h-screen selection:bg-yellow-200">
      {/* --- HERO SECTION --- */}
      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover brightness-[0.65]"
            alt="Goa Beach"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/40 text-yellow-100 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-4 backdrop-blur-md">
              Susegad & Sunshine
            </span>
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-black text-white mb-4 md:mb-6 tracking-tighter drop-shadow-2xl">
              GO<span className="text-yellow-400">A</span>
            </h1>
            <p className="text-gray-100 text-sm sm:text-base md:text-2xl max-w-2xl mx-auto font-medium drop-shadow-lg">
              Sun, Sand, and a Drink in your Hand.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-20 -mt-8 md:-mt-16">
        {/* --- QUICK INFO BAR --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
          {[
            { label: "Vibe", val: "Life of Party", icon: <Music className="w-5 h-5 text-blue-600" /> },
            { label: "Water", val: "Arabian Sea", icon: <Waves className="w-5 h-5 text-blue-600" /> },
            { label: "Travel", val: "Scooty Life", icon: <Bike className="w-5 h-5 text-blue-600" /> },
            { label: "Safety", val: "Tourist Police", icon: <ShieldCheck className="w-5 h-5 text-blue-600" /> }
          ].map((info, i) => (
            <motion.div whileHover={{ y: -5 }} key={i} className="bg-white p-4 md:p-6 rounded-2xl md:rounded-[2rem] flex items-center gap-4 shadow-xl border border-yellow-50">
              <div className="bg-blue-50 p-2 md:p-3 rounded-xl md:rounded-2xl shrink-0">{info.icon}</div>
              <div>
                <p className="text-[9px] md:text-[10px] uppercase font-bold text-slate-400 tracking-wider">{info.label}</p>
                <p className="text-xs md:text-sm font-black text-slate-800">{info.val}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- FILTER TABS --- */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-10 md:mb-16">
          {["All", ...new Set(packages.map((pkg) => pkg.category))].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-6 md:px-10 py-2.5 md:py-4 rounded-full text-[10px] md:text-xs font-black transition-all uppercase tracking-widest ${activeFilter === tab
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105"
                  : "bg-white text-slate-500 hover:bg-yellow-50 border border-slate-100 shadow-sm"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* --- PACKAGE GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {loadingDb && dbTrips.length === 0 ? (
            <div className="col-span-full py-12 flex flex-col items-center justify-center">
              <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-slate-500 text-sm font-bold">Loading destinations...</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg) => (
                <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={pkg.id}
                  className="group bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100">
                  <div className="h-56 sm:h-72 relative overflow-hidden">
                    <img src={pkg.img} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-6 left-6 bg-yellow-400 text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                      {pkg.category}
                    </div>
                  </div>
                  <div className="p-8 md:p-10">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-[10px] md:text-xs font-black text-blue-800 bg-blue-50 px-4 py-2 rounded-full">
                        <Clock className="w-3.5 h-3.5 inline mr-1" /> {pkg.days}
                      </span>
                      <div className="flex items-center text-sm font-black text-slate-800">
                        <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" /> {pkg.rating}
                      </div>
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-6 leading-tight group-hover:text-blue-700 h-[64px] line-clamp-2">{pkg.name}</h3>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                      <div>
                        <p className="text-[10px] text-slate-400 font-black uppercase">Starts From</p>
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
                        className="bg-sky-800 text-white p-3 md:p-4 rounded-xl md:rounded-2xl hover:bg-black transition-all shadow-lg active:scale-95"
                      >
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* --- EXPERIENCE SECTION --- */}
        <div className="mt-20 md:mt-40 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
                More Than Just <br /> <span className="text-blue-600">Beaches.</span>
              </h2>
              <p className="text-slate-500 text-sm md:text-lg leading-relaxed">
                Explore the Portuguese heritage, local spice plantations, and the hidden backwaters that make Goa truly magical.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <Anchor />, title: "Water Sports", desc: "Parasailing, Jet Ski & Scuba." },
                  { icon: <Palmtree />, title: "Beach Shacks", desc: "Delicious seafood & sunsets." },
                  { icon: <Music />, title: "Nightlife", desc: "Iconic clubs in North Goa." },
                  { icon: <Camera />, title: "Heritage", desc: "Old Goa Church & Forts." }
                ].map((item, idx) => (
                  <div key={idx} className="bg-yellow-50/50 p-5 rounded-[1.5rem] border border-yellow-100">
                    <div className="text-blue-600 mb-3">{item.icon}</div>
                    <h4 className="font-black text-slate-800 text-sm mb-1">{item.title}</h4>
                    <p className="text-[10px] text-slate-500 font-medium">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          <div className="order-1 md:order-2 relative">
            <div className="absolute -inset-4 bg-yellow-200 rounded-[3rem] rotate-3 -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1512100356956-c12872638f59?q=80&w=1000"
              className="rounded-[3rem] w-full h-[400px] md:h-[600px] object-cover shadow-2xl"
              alt="Goa Experience"
            />
          </div>
        </div>

        {/* --- FAQ SECTION --- */}
        <div className="mt-20 md:mt-32">
          <div className="text-center mb-10 md:mb-20">
            <span className="text-blue-600 font-black uppercase tracking-widest text-[10px]">Help Center</span>
            <h2 className="text-3xl md:text-6xl font-black text-slate-900 mt-2">Goa <span className="text-yellow-500 underline decoration-blue-500/20 underline-offset-8">Common</span> Queries</h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full p-6 md:p-10 flex items-center justify-between text-left hover:bg-yellow-50/30 transition-colors">
                  <span className="font-black text-slate-800 text-sm md:text-xl pr-6">{faq.q}</span>
                  <div className={`p-2 rounded-full bg-slate-100 transition-transform duration-500 ${openFaq === index ? 'rotate-180 bg-blue-600 text-white' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 md:px-10 pb-10">
                      <p className="text-slate-500 text-sm md:text-lg border-t border-slate-50 pt-6 leading-relaxed font-medium">{faq.a}</p>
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
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="min-h-screen flex items-end sm:items-center justify-center p-3">
            <div className="bg-white w-full max-w-3xl rounded-2xl md:rounded-[28px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
              {/* HEADER */}
              <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setShowBookingPage(false);
                      setSelectedTrip(null);
                    }}
                    className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <div>
                    <h2 className="text-sm font-black text-slate-900">Customize Trip</h2>
                    <p className="text-[9px] text-slate-400">Quick Booking</p>
                  </div>
                </div>
                <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-md bg-cyan-50 text-cyan-600">
                  {selectedTrip.category}
                </span>
              </div>

              {/* BODY */}
              <div className="p-5 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* LEFT */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="h-28 sm:h-40 rounded-xl overflow-hidden shadow-sm">
                      <img
                        src={selectedTrip.img}
                        alt={selectedTrip.name}
                        className="w-full h-full object-cover animate-fade-in"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600'; }}
                      />
                    </div>
                    <div className="mt-3">
                      <h1 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">{selectedTrip.name}</h1>
                      <p className="text-[9px] uppercase tracking-[2px] text-cyan-500 font-black mt-1">{selectedTrip.days}</p>
                      <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">{selectedTrip.description}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex-shrink-0">
                    <span className="text-[9px] uppercase text-slate-400 font-black tracking-wider">Starting Price</span>
                    <div className="text-xl sm:text-2xl font-black text-[#00bcd4]">₹{selectedTrip.price}</div>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="lg:col-span-7">
                  <form onSubmit={handleBooking} className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Full Name"
                          required
                          value={bookingData.fullName}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-cyan-500 transition-all focus:ring-2 focus:ring-cyan-50"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          required
                          value={bookingData.email}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-cyan-500 transition-all focus:ring-2 focus:ring-cyan-50"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Phone Number"
                          required
                          value={bookingData.phone}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-cyan-500 transition-all focus:ring-2 focus:ring-cyan-50"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Departure Date</label>
                        <input
                          type="date"
                          name="travelDate"
                          required
                          value={bookingData.travelDate}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-cyan-500 transition-all focus:ring-2 focus:ring-cyan-50"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <textarea
                          rows="2"
                          name="message"
                          placeholder="Special Requirements or Customizations..."
                          value={bookingData.message}
                          onChange={handleChange}
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs resize-none outline-none focus:border-cyan-500 transition-all focus:ring-2 focus:ring-cyan-50"
                        ></textarea>
                      </div>
                      <div className="sm:col-span-2 mt-2">
                        <button
                          type="submit"
                          className="w-full h-11 rounded-xl bg-[#00bcd4] hover:bg-[#00acc1] text-white text-xs font-black uppercase tracking-widest transition-all shadow-md active:scale-98"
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

export default Goa;