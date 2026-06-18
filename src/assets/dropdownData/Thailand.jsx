const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import toast from 'react-hot-toast';

import React, { useState, useEffect, useRef } from "react"; // 1. Added useRef

import {
  Clock,
  Star,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Compass,
  Waves,
  Plane,
  ChevronDown,
  Utensils,
  Hotel,
  Globe,
  MapPin,
  Sun,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

const Thailand = () => {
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

  // Fetch Thailand Packages dynamically from DB
  useEffect(() => {
    const getThailandTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${_API}/api/trips`);
        const result = await response.json();
        if (result.success) {
          const thailandTrips = result.data.filter(t => 
            (t.location && t.location.toLowerCase().includes("thailand")) ||
            (t.title && t.title.toLowerCase().includes("thailand"))
          );
          setDbTrips(thailandTrips);
        }
      } catch (error) {
        console.error("Error fetching Thailand trips from DB:", error);
      } finally {
        setLoadingDb(false);
      }
    };
    getThailandTrips();
  }, []);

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
      toast.error("Please fill all required fields");
      return;
    }

    // 4. Set lock to true
    isSubmitting.current = true;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/bookings`, {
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
        toast.success("Booking Submitted Successfully!");
        setBookingData({ fullName: "", email: "", phone: "", travelDate: "", message: "" });
        setShowBookingPage(false);
        setSelectedTrip(null);
      } else {
        toast.error(data.message || "Booking Failed");
      }
    } catch (error) {
      console.log("Booking Error:", error);
      toast.error("Server Error");
    } finally {
      // 5. UNLOCK in all cases (success or failure)
      isSubmitting.current = false;
    }
  }

  // =================================================
  // PACKAGES
  // =================================================

  const staticPackages = [
    {
      id: 1,
      name: "Phuket & Krabi Escape",
      days: "6D / 5N",
      price: "45,000",
      rating: 4.9,
      category: "Beach",
      location: "Phuket",
      image:
        "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&w=1200",
      details:
        "Luxury island hopping, crystal clear waters, beach clubs, and tropical adventures.",
    },

    {
      id: 2,
      name: "Bangkok City Lights",
      days: "5D / 4N",
      price: "38,000",
      rating: 4.7,
      category: "City",
      location: "Bangkok",
      image:
        "https://images.unsplash.com/photo-1504609770352-25034982676e?auto=format&fit=crop&w=1200",
      details:
        "Explore Bangkok nightlife, floating markets, luxury malls, and rooftop cafes.",
    },

    {
      id: 3,
      name: "Chiang Mai Retreat",
      days: "4D / 3N",
      price: "32,000",
      rating: 4.8,
      category: "Culture",
      location: "Chiang Mai",
      image:
        "https://images.unsplash.com/photo-1598970605070-a38a6ccd3a2d?auto=format&fit=crop&w=1200",
      details:
        "Temples, mountain vibes, local culture, elephant sanctuaries, and peaceful escapes.",
    },

    {
      id: 4,
      name: "Full Moon Party",
      days: "5D / 4N",
      price: "42,000",
      rating: 4.9,
      category: "Nightlife",
      location: "Koh Phangan",
      image:
        "https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=1200",
      details:
        "Beach parties, neon nights, DJs, island hopping, and unforgettable nightlife.",
    },
    {
      id: 7,
      name: "Krabi Rock Climbing",
      days: "4D / 3N",
      price: "28,000",
      rating: 4.8,
      category: "Adventure",
      location: "Krabi",
      image: "https://images.unsplash.com/photo-1522163182402-834f87578546?auto=format&fit=crop&w=1200",
      details: "World-class limestone cliffs, guided climbing, and breathtaking coastal views.",
    },
    {
      id: 8,
      name: "Ayutthaya Historical Tour",
      days: "3D / 2N",
      price: "18,000",
      rating: 4.6,
      category: "Culture",
      location: "Ayutthaya",
      image: "https://images.unsplash.com/photo-1582467532345-0d048d0859a1?auto=format&fit=crop&w=1200",
      details: "Step back in time with ancient temple ruins and UNESCO heritage sites.",
    },
    {
      id: 9,
      name: "Hua Hin Golf & Spa",
      days: "5D / 4N",
      price: "55,000",
      rating: 4.9,
      category: "Luxury",
      location: "Hua Hin",
      image: "https://images.unsplash.com/photo-1587293852726-70b35612f02d?auto=format&fit=crop&w=1200",
      details: "Premium golf courses paired with world-class spa treatments for total relaxation.",
    },

    {
      id: 5,
      name: "Phi Phi Luxury Stay",
      days: "7D / 6N",
      price: "85,000",
      rating: 5.0,
      category: "Luxury",
      location: "Phi Phi",
      image:
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200",
      details:
        "Private villas, luxury resorts, sunset cruises, and premium island experiences.",
    },

    {
      id: 6,
      name: "Koh Samui Adventure",
      days: "5D / 4N",
      price: "52,000",
      rating: 4.8,
      category: "Adventure",
      location: "Koh Samui",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200",
      details:
        "Adventure sports, jet skiing, beaches, waterfalls, and island exploration.",
    },
  ];

  const dbMapped = dbTrips.map((t) => ({
    id: t._id,
    name: t.title,
    days: t.duration || "Custom",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    rating: 4.8,
    category: t.category === "Weekend" ? "Nightlife" : t.category === "International" ? "Luxury" : (t.category || "Beach"),
    location: t.location || "Thailand",
    image: t.image || t.mainImage || "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&w=1200",
    details: t.description || "Beautiful expedition to Thailand."
  }));

  const packages = dbMapped.length > 0 ? dbMapped : staticPackages;

  // =================================================
  // FAQ
  // =================================================

  const faqs = [
    {
      q: "Thailand visit karne ka best time?",
      a: "November se April Thailand travel ke liye best season mana jata hai.",
    },

    {
      q: "Indian citizens ko visa chahiye?",
      a: "Indian travelers ke liye Visa on Arrival available hota hai.",
    },

    {
      q: "Thailand honeymoon ke liye accha hai?",
      a: "Haan, Thailand beaches aur luxury resorts honeymoon ke liye perfect hain.",
    },

    {
      q: "Veg food milta hai?",
      a: "Bangkok aur Phuket mein Indian aur veg restaurants easily available hain.",
    },
  ];

  // =================================================
  // FILTER
  // =================================================

  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter(
        (pkg) =>
          pkg.category === activeFilter
      );

  // =================================================
  // RETURN
  // =================================================

  return (
    <div className="bg-[#f8fafc] min-h-screen overflow-hidden">

      {/* HERO */}

      <section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110"
        >
          <source
            src="/59303-492700405_medium.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
          >

            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md text-white px-5 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-black mb-6">

              <Sun className="w-4 h-4 text-yellow-300" />

              Land Of Smiles

            </span>

            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black text-white tracking-tight leading-none">

              THAI
              <span className="text-emerald-400">
                LAND
              </span>

            </h1>

            <p className="text-white/80 text-sm sm:text-base md:text-xl leading-relaxed max-w-2xl mx-auto mt-6">

              Exotic islands, luxury resorts,
              nightlife and tropical adventures.

            </p>

          </motion.div>
        </div>
      </section>

      {/* FILTER */}

      <section className="py-14">

        <div className="flex flex-wrap justify-center gap-3 px-4">

          {["All", ...new Set(packages.map((pkg) => pkg.category))].map((tab) => (
            <button
              key={tab}
              onClick={() =>
                setActiveFilter(tab)
              }
              className={`px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all duration-300 ${activeFilter === tab
                  ? "bg-emerald-600 text-white"
                  : "bg-white border border-slate-200 text-slate-500"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* PACKAGE GRID */}

      <section className="pb-24 max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {loadingDb && dbTrips.length === 0 ? (
            <div className="col-span-full py-12 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-slate-500 text-sm font-bold">Checking packages...</p>
            </div>
          ) : (
            filteredPackages.map((pkg) => (

              <div
                key={pkg.id}
                className="group bg-white rounded-[1rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
              >

                <div className="relative h-60 overflow-hidden">

                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute top-4 left-4 bg-white/90 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-emerald-600">

                    {pkg.category}

                  </div>
                </div>

                <div className="p-5 flex flex-col flex-grow">

                  <div className="flex items-center justify-between ">

                    <span className="text-[10px] font-black bg-emerald-50 text-emerald-700 px-3 py-2 rounded-xl">

                      <Clock className="inline w-3 h-3 mr-1" />

                      {pkg.days}

                    </span>

                    <div className="flex items-center text-sm font-black">

                      <Star className="w-4 h-4 fill-current text-yellow-500 mr-1" />

                      {pkg.rating}

                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 mb-4">

                    {pkg.name}

                  </h3>

                  <div className="flex items-center text-slate-500 text-sm mb-6">

                    <MapPin className="w-4 h-4 mr-2" />

                    {pkg.location}

                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-8">

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <Hotel className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] font-black uppercase text-slate-500">

                        Stay

                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <Utensils className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] font-black uppercase text-slate-500">

                        Meals

                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-3 text-center">

                      <ShieldCheck className="mx-auto w-5 h-5 text-slate-400 mb-2" />

                      <p className="text-[9px] font-black uppercase text-slate-500">

                        Visa

                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-dashed pt-6 mt-auto">

                    <div>

                      <p className="text-[10px] uppercase font-black tracking-widest text-slate-400">

                        Starting From

                      </p>

                      <h4 className="text-3xl font-black text-slate-900">

                        ₹{pkg.price}

                      </h4>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedTrip(pkg);
                        setShowBookingPage(true);
                      }}
                      className="bg-emerald-600 text-white p-4 rounded-2xl hover:bg-black transition-all duration-300"
                    >

                      <ArrowRight className="w-5 h-5" />

                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ================================================= */}
      {/* FAQ SECTION */}
      {/* ================================================= */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-black text-slate-900 mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-slate-100 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors text-left"
                >
                  <span className="font-black text-slate-900">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === index ? "rotate-180" : ""
                      }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-slate-500 text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>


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
      )}</div>
  );
};

export default Thailand;