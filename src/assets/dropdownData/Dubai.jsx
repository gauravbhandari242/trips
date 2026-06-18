const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import toast from 'react-hot-toast';
import React, { useEffect, useRef, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Star,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Plane,
  ArrowLeft,
  Sparkles,
  MapPin,
  Hotel,
  Car,
} from "lucide-react";

const Dubai = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showBookingPage, setShowBookingPage] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [dbTrips, setDbTrips] = useState([]);
  const [loadingDb, setLoadingDb] = useState(true);

  // ================= BUTTON LOADING =================
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ================= BOOKING FORM =================
  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    message: "",
  });

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= BODY SCROLL =================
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

  // Fetch Dubai Packages dynamically from DB
  useEffect(() => {
    const getDubaiTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${_API}/api/trips`);
        const result = await response.json();
        if (result.success) {
          const dubaiTrips = result.data.filter(t =>
            (t.location && t.location.toLowerCase().includes("dubai")) ||
            (t.title && t.title.toLowerCase().includes("dubai"))
          );
          setDbTrips(dubaiTrips);
        }
      } catch (error) {
        console.error("Error fetching Dubai trips from DB:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    getDubaiTrips();
  }, []);

  // ================= HANDLE BOOKING =================
  const handleBooking = async (e) => {
    e.preventDefault();

    // STOP MULTIPLE SUBMIT
    if (isSubmitting) return;

    // VALIDATION
    if (
      !bookingData.fullName ||
      !bookingData.email ||
      !bookingData.phone ||
      !bookingData.travelDate
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      // BUTTON LOCK
      setIsSubmitting(true);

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
              selectedTrip?.name,

            tripPrice:
              selectedTrip?.price,

            tripLocation:
              selectedTrip?.location ||
              "Dubai",

            tripCategory:
              selectedTrip?.category,
          }),
        }
      );

      let data = {};

      try {
        data =
          await response.json();
      } catch (err) {
        data = {};
      }

      if (response.ok) {
        toast.success("Booking Submitted Successfully!");

        // RESET FORM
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
      // BUTTON UNLOCK
      setIsSubmitting(false);
    }
  };

  // PACKAGES
  const staticPackages = [
    {
      id: 1,
      name: "Burj Khalifa Tour",
      days: "4D / 3N",
      price: "55,000",
      rating: 4.9,
      category: "City",
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800",
    },
    {
      id: 2,
      name: "Desert Safari",
      days: "5D / 4N",
      price: "48,000",
      rating: 4.8,
      category: "Adventure",
      img: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=800",
    },
    {
      id: 3,
      name: "Luxury Yacht",
      days: "6D / 5N",
      price: "85,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1528702748617-c64d49f918af?auto=format&fit=crop&w=800",
    },
    {
      id: 4,
      name: "Lapita Resort",
      days: "5D / 4N",
      price: "62,000",
      rating: 4.7,
      category: "Family",
      img: "https://images.unsplash.com/photo-1582672093235-950106981881?auto=format&fit=crop&w=800",
    },
    {
      id: 5,
      name: "Palm Atlantis",
      days: "7D / 6N",
      price: "92,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=800",
    },
    {
      id: 6,
      name: "Dubai Mall Tour",
      days: "3D / 2N",
      price: "38,000",
      rating: 4.6,
      category: "City",
      img: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=800",
    },
    {
      id: 7,
      name: "Skyline Helicopter",
      days: "2D / 1N",
      price: "95,000",
      rating: 5.0,
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800",
    },
    {
      id: 8,
      name: "Dubai Marina",
      days: "4D / 3N",
      price: "44,000",
      rating: 4.7,
      category: "City",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800",
    },
  ];

  const dbMapped = dbTrips.map((t) => ({
    id: t._id,
    name: t.title,
    days: t.duration || "Custom",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    rating: 4.8,
    category: t.category === "Weekend" ? "City" : t.category === "International" ? "Luxury" : (t.category || "Adventure"),
    img: t.image || t.mainImage || "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800",
  }));

  const packages = dbMapped.length > 0 ? dbMapped : staticPackages;

  // FAQ
  const faqs = [
    {
      q: "Dubai visit karne ka best time kab hai?",
      a: "Best time November se March tak hota hai jab weather pleasant hota hai.",
    },
    {
      q: "Dubai visa kitne din me milta hai?",
      a: "Usually Dubai tourist e-visa 3-5 working days me process ho jata hai.",
    },
    {
      q: "Dubai safe hai kya?",
      a: "Dubai duniya ke safest tourist destinations me se ek hai.",
    },
    {
      q: "Dubai me shopping kaha famous hai?",
      a: "Dubai Mall, Gold Souk aur Mall of Emirates bahut famous shopping spots hain.",
    },
  ];

  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter((pkg) => pkg.category === activeFilter);

  return (
    <div className="bg-[#0B1120] min-h-screen text-white overflow-hidden">
      {/* HERO */}
      <section className="relative h-[40vh] sm:h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4 }}
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.35]"
        />

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-amber-500/20 border border-amber-400/20 text-amber-400 text-[10px] sm:text-xs uppercase tracking-[0.25em] font-black">
              <Sparkles size={14} />
              Luxury Dubai Trips
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black mt-5 tracking-tighter leading-none">
              DU<span className="text-amber-500">BAI</span>
            </h1>

            <p className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-base md:text-xl leading-relaxed mt-5 px-2">
              Experience luxury, adventure and unforgettable skyline views.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-14 relative z-20">
        {/* QUICK INFO */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14">
          {[
            {
              title: "Visa",
              value: "Easy E-Visa",
              icon: <Plane className="text-amber-500 w-5 h-5" />,
            },
            {
              title: "Hotels",
              value: "Luxury Stays",
              icon: <Hotel className="text-amber-500 w-5 h-5" />,
            },
            {
              title: "Transport",
              value: "Private Cabs",
              icon: <Car className="text-amber-500 w-5 h-5" />,
            },
            {
              title: "Safety",
              value: "Very Safe",
              icon: <ShieldCheck className="text-amber-500 w-5 h-5" />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="bg-slate-900/80 border border-slate-700 rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex items-center gap-3"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              <div>
                <p className="text-[10px] sm:text-xs uppercase text-slate-500 font-bold">
                  {item.title}
                </p>

                <h3 className="text-sm sm:text-base font-black">
                  {item.value}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 sm:mb-12">
          {["All", ...new Set(packages.map((pkg) => pkg.category))].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-5 sm:px-7 py-2.5 sm:py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] sm:text-xs transition-all duration-300 ${activeFilter === tab
                ? "bg-amber-500 text-black scale-105"
                : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* PACKAGE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          <AnimatePresence>
            {loadingDb && dbTrips.length === 0 ? (
              <div className="col-span-full py-12 flex flex-col items-center justify-center bg-slate-900/50 rounded-3xl border border-slate-700 shadow-sm">
                <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-slate-400 text-sm font-bold">Checking packages...</p>
              </div>
            ) : (
              filteredPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  whileHover={{ y: -6 }}
                  className="bg-slate-900/70 border border-slate-700 rounded-[2rem] overflow-hidden group"
                >
                  {/* IMAGE */}
                  <div className="relative h-52 sm:h-56 overflow-hidden">
                    <img
                      src={pkg.img}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                    <div className="absolute top-4 left-4 bg-amber-500 text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {pkg.category}
                    </div>

                    <div className="absolute bottom-4 left-4 flex items-center gap-1 text-xs sm:text-sm text-white">
                      <MapPin size={14} className="text-amber-500" />
                      Dubai, UAE
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-xl text-[10px] sm:text-[11px] font-black">
                        <Clock className="inline w-3 h-3 mr-1" />
                        {pkg.days}
                      </div>

                      <div className="flex items-center text-xs sm:text-sm text-white font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 mr-1" />
                        {pkg.rating}
                      </div>
                    </div>

                    <h2 className="text-lg sm:text-xl font-black mb-3 leading-tight group-hover:text-amber-500 transition">
                      {pkg.name}
                    </h2>

                    <p className="text-slate-400 text-sm leading-relaxed mb-5">
                      Premium Dubai experience with sightseeing & luxury stay.
                    </p>

                    <div className="flex items-center justify-between border-t border-slate-700 pt-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
                          Starting
                        </p>

                        <h3 className="text-xl sm:text-2xl font-black text-amber-500">
                          ₹{pkg.price}
                        </h3>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedTrip({
                            name: pkg.name,
                            days: pkg.days,
                            price: pkg.price,
                            category: pkg.category,
                            image: pkg.img,
                            details:
                              "Luxury Dubai package with hotel stay, city tours, transfers and premium experiences.",
                          });

                          setShowBookingPage(true);
                        }}
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-500 hover:bg-white text-black flex items-center justify-center transition-all duration-300 hover:scale-110"
                      >
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* FAQ */}
        <div className="mt-24 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">
              Travel <span className="text-amber-500">Guide</span>
            </h2>

            <p className="text-slate-400 mt-4 text-sm sm:text-base">
              Dubai trip planning se pehle important information.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-900/70 border border-slate-700 rounded-3xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4"
                >
                  <span className="text-sm sm:text-lg font-black text-left">
                    {faq.q}
                  </span>

                  <ChevronDown
                    className={`transition duration-300 text-amber-500 shrink-0 ${openFaq === index ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <p className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-slate-400 leading-relaxed border-t border-slate-700 pt-5">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-20 rounded-[1rem] sm:rounded-[1rem] mb-20 bg-gradient-to-br from-amber-500 to-orange-600 p-8 sm:p-12 text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black">
            Ready For Dubai?
          </h2>

          <p className="text-black/80 mt-5 max-w-2xl mx-auto text-sm sm:text-lg">
            Connect with our travel experts and create your dream itinerary.
          </p>

          <button className="mt-8 bg-black text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-black hover:scale-105 transition">
            Talk To Expert
          </button>
        </motion.div>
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
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1591267990532-e5bdb659ef71?q=80&w=600'; }}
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

export default Dubai;