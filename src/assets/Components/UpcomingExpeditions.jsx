import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineCalendar, HiOutlineClock } from "react-icons/hi";
import {
  ChevronDown,
  Sun,
  MapPin,
  Star,
  Plane,
  ShieldCheck,
  Compass,
  Mountain,
  Camera,
  Heart,
  ArrowRight,
} from "lucide-react";

// ================= DATA =================
const monthlyData = {
  "MAY '26": [
    {
      id: 101,
      title: "8 Days Spiti Bike Trip: Ride to Tibet's Edge",
      price: "27,999",
      duration: "7N/8D",
      dates: "30 May",
      img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=1200",
      location: "Spiti Valley",
      rating: "4.9",
    },
    {
      id: 102,
      title: "3 Days Triund Trek: Dharamkot & McLeodGanj",
      price: "7,499",
      duration: "2N/3D",
      dates: "15 May",
      img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200",
      location: "Himachal",
      rating: "4.7",
    },
  ],
  "JUN '26": [
    {
      id: 201,
      title: "Leh Ladakh Expedition: The Ultimate Pass",
      price: "35,000",
      duration: "9N/10D",
      dates: "12 Jun",
      img: "https://images.unsplash.com/photo-1583997052301-0042b33fc598?q=80&w=1200",
      location: "Ladakh",
      rating: "5.0",
    },
    {
      id: 202,
      title: "Kashmir Great Lakes Adventure",
      price: "22,000",
      duration: "5N/6D",
      dates: "18 Jun",
      img: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1200",
      location: "Kashmir",
      rating: "4.8",
    },
  ],
  "JUL '26": [
    {
      id: 250,
      title: "Valley of Flowers Trek: Monsoon Magic",
      price: "15,500",
      duration: "5N/6D",
      dates: "10 Jul",
      img: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?q=80&w=1200",
      location: "Uttarakhand",
      rating: "4.9",
    },
    {
      id: 251,
      title: "Tawang Road Trip Adventure",
      price: "29,999",
      duration: "7N/8D",
      dates: "22 Jul",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
      location: "Arunachal",
      rating: "4.8",
    },
  ],
  "AUG '26": [
    {
      id: 301,
      title: "Meghalaya Waterfalls Escape",
      price: "18,999",
      duration: "4N/5D",
      dates: "8 Aug",
      img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1200",
      location: "Meghalaya",
      rating: "4.8",
    },
    {
      id: 302,
      title: "Zanskar Frozen Valley Expedition",
      price: "42,000",
      duration: "8N/9D",
      dates: "28 Aug",
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200",
      location: "Zanskar",
      rating: "5.0",
    },
  ],
};

const faqs = [
  {
    q: "Trips ke liye booking kitne din pehle karni chahiye?",
    a: "Peak season trips ke liye kam se kam 30-45 din pehle booking karna best rehta hai.",
  },
  {
    q: "Kya EMI option available hai?",
    a: "Haan, selected trips par no-cost EMI aur partial payment option available hai.",
  },
  {
    q: "Kya solo travelers join kar sakte hain?",
    a: "Bilkul. Hamare kaafi travelers solo join karte hain aur group experience enjoy karte hain.",
  },
  {
    q: "Kya meals included hote hain?",
    a: "Most packages me breakfast aur dinner included rehte hain.",
  },
];

const highlights = [
  {
    title: "Handpicked Routes",
    desc: "Every itinerary is designed for maximum adventure and comfort.",
    icon: <Compass className="w-5 h-5 md:w-7 h-7" />,
  },
  {
    title: "Verified Stays",
    desc: "Premium camps, hotels and mountain homestays included.",
    icon: <ShieldCheck className="w-5 h-5 md:w-7 h-7" />,
  },
  {
    title: "Epic Landscapes",
    desc: "Ride through valleys, passes, lakes and hidden villages.",
    icon: <Mountain className="w-5 h-5 md:w-7 h-7" />,
  },
];

const UpcomingExpeditions = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const handleTripNavigation = (trip) => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const titleLower = trip.title.toLowerCase();

    if (titleLower.includes("spiti")) {
      navigate("/destinations/spiti-expedition");
    } else if (titleLower.includes("kashmir")) {
      navigate("/destinations/kashmir-summer");
    } else if (titleLower.includes("meghalaya")) {
      navigate("/destinations/meghalaya-adventure");
    } else if (titleLower.includes("ladakh")) {
      navigate("/destinations/ladakh");
    } else if (titleLower.includes("rajasthan")) {
      navigate("/destinations/rajasthan");
    } else {
      navigate(`/tripsPage?search=${encodeURIComponent(trip.location || trip.title)}`);
    }
  };

  const allTrips = Object.entries(monthlyData).flatMap(([month, trips]) =>
    trips.map((trip) => ({ ...trip, month }))
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] overflow-x-hidden antialiased select-none">
      
      {/* ================= HERO SECTION (FIXED HEIGHT FOR 200PX BASE) ================= */}
      <section className="relative h-[240px] sm:h-[450px] md:h-[550px] lg:h-[75vh] flex items-center justify-center overflow-hidden w-full bg-slate-900">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src="/sample-5.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/85 z-[2]" />

        <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-7xl mx-auto pt-4 pb-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center justify-center"
          >
            <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 backdrop-blur-md text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-[9px] md:text-xs uppercase tracking-[0.25em] font-black mb-3 sm:mb-6 shadow-sm">
              <Sun className="w-3 h-3 text-yellow-400" />
              Adventure Awaits
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none uppercase drop-shadow-sm">
              UPCOMING
              <span className="block sm:inline text-cyan-400 sm:ml-3">TRIPS</span>
            </h1>

            <p className="text-white/80 text-[11px] sm:text-sm md:text-lg max-w-xs sm:max-w-xl md:max-w-2xl mx-auto mt-3 sm:mt-6 font-medium tracking-wide leading-normal">
              Explore high mountains, hidden valleys, frozen lakes and unforgettable road trips.
            </p>
          </motion.div>
        </div>
        
        {/* Hidden on smallest frames to prevent overlap with bottom grid */}
        <div 
          className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-20 animate-bounce cursor-pointer p-2 rounded-full bg-black/10 hover:bg-white/10 backdrop-blur-sm border border-white/10 transition-colors" 
          onClick={() => window.scrollBy({ top: window.innerHeight - 120, behavior: 'smooth' })}
        >
          <ChevronDown className="w-5 h-5 text-white/90" />
        </div>
      </section>

      {/* ================= QUICK INFO MATRIX ================= */}
      <div className="max-w-7xl mx-auto px-4 relative z-20 -mt-8 sm:-mt-16 md:-mt-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-12 md:mb-20">
          {[
            { label: "Trips", val: "50+ Destinations", icon: <Plane className="w-4 h-4 md:w-5 md:h-5 text-cyan-500" /> },
            { label: "Support", val: "24/7 Available", icon: <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-cyan-500" /> },
            { label: "Experiences", val: "Premium Routes", icon: <Compass className="w-4 h-4 md:w-5 md:h-5 text-cyan-500" /> },
            { label: "Moments", val: "Lifetime Memories", icon: <Camera className="w-4 h-4 md:w-5 md:h-5 text-cyan-500" /> },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="bg-white rounded-xl md:rounded-3xl p-3.5 md:p-6 shadow-xl border border-slate-100/80 flex flex-col justify-between"
            >
              <div>
                <div className="bg-cyan-50 w-fit p-2 md:p-3 rounded-lg md:rounded-2xl mb-2 md:mb-4">
                  {item.icon}
                </div>
                <p className="text-[8px] md:text-[10px] uppercase font-black text-slate-400 tracking-widest mb-0.5">
                  {item.label}
                </p>
              </div>
              <h4 className="text-slate-900 text-[11px] sm:text-xs md:text-lg font-black truncate">
                {item.val}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= TRIP CARDS SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 pb-16 md:pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence>
            {allTrips.map((pkg) => (
              <motion.div
                key={pkg.id}
                layout
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 flex flex-col transition-all duration-300"
              >
                {/* IMAGE */}
                <div className="relative h-48 sm:h-60 md:h-68 overflow-hidden cursor-pointer" onClick={() => handleTripNavigation(pkg)}>
                  <img
                    src={pkg.img}
                    alt={pkg.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-yellow-300 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[11px] md:text-sm font-black text-black shadow-md">
                    ₹{pkg.price}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[8px] md:text-[10px] font-black text-cyan-600 uppercase tracking-widest">
                    {pkg.month}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-4 md:p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[8px] md:text-xs font-black bg-cyan-50 text-cyan-700 px-2 py-1 rounded-lg flex items-center gap-1">
                      <HiOutlineClock className="w-3 h-3" />
                      {pkg.duration}
                    </span>
                    <div className="flex items-center text-xs md:text-sm font-black">
                      <Star className="w-3.5 h-3.5 fill-current text-yellow-500 mr-1" />
                      {pkg.rating}
                    </div>
                  </div>

                  <h3 
                    className="text-sm md:text-xl font-black text-slate-900 mb-1.5 leading-snug hover:text-cyan-600 cursor-pointer transition-colors line-clamp-2 min-h-[2.5rem] md:min-h-[3rem]"
                    onClick={() => handleTripNavigation(pkg)}
                  >
                    {pkg.title}
                  </h3>

                  <div className="flex items-center text-slate-500 text-[11px] md:text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5 mr-1 shrink-0 text-slate-400" />
                    {pkg.location}
                  </div>

                  <div className="bg-slate-50 rounded-xl p-2.5 md:p-3.5 border border-slate-100 mb-4 md:mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-slate-700 font-bold text-[11px] md:text-sm">
                        <HiOutlineCalendar className="text-cyan-600 text-base md:text-lg" />
                        {pkg.dates}
                      </div>
                      <div className="text-[8px] md:text-[9px] uppercase font-black tracking-widest text-slate-400">
                        Departure
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleTripNavigation(pkg)}
                    className="mt-auto w-full bg-cyan-500 hover:bg-slate-900 text-white py-3 rounded-xl md:rounded-2xl font-black text-[11px] md:text-sm uppercase tracking-[0.1em] transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-[0.98]"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ================= HIGHLIGHTS TRUST BANNER ================= */}
      <section className="py-12 md:py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">
              Why Travel <span className="text-cyan-500">With Us</span>
            </h2>
            <p className="text-slate-500 text-[11px] sm:text-sm max-w-xl mx-auto">
              Experience premium adventures crafted by travel experts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="bg-slate-900 text-white rounded-2xl md:rounded-[2rem] p-5 sm:p-8 shadow-md"
              >
                <div className="bg-cyan-500 w-10 h-10 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-4 md:mb-6 shadow-sm text-slate-900">
                  {item.icon}
                </div>
                <h3 className="text-base md:text-xl font-black mb-1.5">
                  {item.title}
                </h3>
                <p className="text-white/70 text-[11px] md:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ACCORDION ================= */}
      <section className="py-12 md:py-20 bg-[#f8fafc]">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-8 md:mb-14">
            <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-[11px] sm:text-sm">
              Everything you need before your next expedition.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl md:rounded-2xl border border-slate-100 overflow-hidden shadow-sm"
                >
                  <button 
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-4 md:p-6 text-left focus:outline-none group"
                  >
                    <span className="font-black text-slate-900 pr-3 text-xs sm:text-sm md:text-base group-hover:text-cyan-600 transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-cyan-600 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  <motion.div 
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 md:px-6 pb-4 md:pb-5">
                      <p className="text-slate-500 border-t pt-3 text-xs sm:text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA BOTTOM BANNER ================= */}
      <section className="px-4 pb-12 md:pb-20 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto relative rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-xl min-h-[300px] sm:min-h-[380px] flex items-center">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            alt=""
          />
          <div className="absolute inset-0 bg-black/75 z-0" />

          <div className="relative z-10 py-10 px-4 sm:px-6 text-center w-full">
            <Heart className="w-8 h-8 md:w-10 md:h-10 text-cyan-400 mx-auto mb-4 animate-pulse" />
            <h2 className="text-xl sm:text-3xl md:text-5xl font-black text-white mb-3 uppercase tracking-tight max-w-2xl mx-auto leading-tight">
              Your Next Adventure <br className="sm:hidden" /> Starts Here
            </h2>
            <p className="text-white/70 max-w-md mx-auto mb-6 text-[11px] sm:text-sm tracking-wide">
              Book your dream expedition today and create memories that will last forever.
            </p>
            <button 
              onClick={() => {
                window.scrollTo({ top: window.innerHeight * 0.4, behavior: 'smooth' });
              }}
              className="bg-cyan-500 hover:bg-white hover:text-cyan-600 text-white px-6 py-3 rounded-lg md:rounded-xl font-black text-[11px] md:text-sm transition-all duration-200 uppercase tracking-wider"
            >
              Explore Trips
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UpcomingExpeditions;