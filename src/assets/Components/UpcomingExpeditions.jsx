import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineCalendar,
  HiOutlineClock,
} from "react-icons/hi";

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

// ================= FAQ =================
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

// ================= HIGHLIGHTS =================
const highlights = [
  {
    title: "Handpicked Routes",
    desc: "Every itinerary is designed for maximum adventure and comfort.",
    icon: <Compass className="w-7 h-7" />,
  },

  {
    title: "Verified Stays",
    desc: "Premium camps, hotels and mountain homestays included.",
    icon: <ShieldCheck className="w-7 h-7" />,
  },

  {
    title: "Epic Landscapes",
    desc: "Ride through valleys, passes, lakes and hidden villages.",
    icon: <Mountain className="w-7 h-7" />,
  },
];

// ================= COMPONENT =================
const UpcomingExpeditions = () => {
  const allTrips = Object.entries(monthlyData).flatMap(([month, trips]) =>
    trips.map((trip) => ({ ...trip, month }))
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">

        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/sample-5.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60 z-[1]" />

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/80 z-[2]" />

        {/* CONTENT */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md text-white px-5 py-2 rounded-full text-[10px] md:text-xs uppercase tracking-[0.3em] font-black mb-6">
              <Sun className="w-4 h-4 text-yellow-400" />
              Adventure Awaits
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black text-white tracking-tight leading-none">
              UPCOMING
              <span className="text-cyan-400"> TRIPS</span>
            </h1>

            <p className="text-white/80 text-sm sm:text-base md:text-xl leading-relaxed max-w-2xl mx-auto mt-6">
              Explore high mountains, hidden valleys,
              frozen lakes and unforgettable road trips.
            </p>

          </motion.div>

        </div>

        {/* SCROLL */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/80" />
        </div>

      </section>

      {/* ================= QUICK INFO ================= */}
      <div className="max-w-7xl mx-auto px-4 relative z-20 -mt-16">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">

          {[
            {
              label: "Trips",
              val: "50+ Destinations",
              icon: <Plane className="w-5 h-5 text-cyan-500" />,
            },

            {
              label: "Support",
              val: "24/7 Available",
              icon: <ShieldCheck className="w-5 h-5 text-cyan-500" />,
            },

            {
              label: "Experiences",
              val: "Premium Routes",
              icon: <Compass className="w-5 h-5 text-cyan-500" />,
            },

            {
              label: "Moments",
              val: "Lifetime Memories",
              icon: <Camera className="w-5 h-5 text-cyan-500" />,
            },
          ].map((item, i) => (

            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl p-5 md:p-6 shadow-xl border border-slate-100"
            >

              <div className="bg-cyan-50 w-fit p-3 rounded-2xl mb-4">
                {item.icon}
              </div>

              <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">
                {item.label}
              </p>

              <h4 className="text-slate-900 text-sm md:text-lg font-black">
                {item.val}
              </h4>

            </motion.div>

          ))}

        </div>

      </div>

      {/* ================= TRIP CARDS ================= */}
      <section className="max-w-7xl mx-auto px-4 pb-24">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <AnimatePresence>

            {allTrips.map((pkg) => (

              <motion.div
                key={pkg.id}
                layout
                whileHover={{ y: -10 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 flex flex-col"
              >

                {/* IMAGE */}
                <div className="relative h-72 overflow-hidden">

                  <img
                    src={pkg.img}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  {/* PRICE */}
                  <div className="absolute top-5 left-5 bg-yellow-300 px-5 py-2 rounded-full text-sm font-black text-black shadow-lg">
                    ₹{pkg.price}
                  </div>

                  {/* MONTH */}
                  <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black text-cyan-600 uppercase tracking-widest">
                    {pkg.month}
                  </div>

                </div>

                {/* CONTENT */}
                <div className="p-6 flex flex-col flex-grow">

                  {/* TOP */}
                  <div className="flex items-center justify-between mb-5">

                    <span className="text-[10px] md:text-xs font-black bg-cyan-50 text-cyan-700 px-3 py-2 rounded-xl">
                      <HiOutlineClock className="inline w-4 h-4 mr-1" />
                      {pkg.duration}
                    </span>

                    <div className="flex items-center text-sm font-black">
                      <Star className="w-4 h-4 fill-current text-yellow-500 mr-1" />
                      {pkg.rating}
                    </div>

                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 leading-tight">
                    {pkg.title}
                  </h3>

                  {/* LOCATION */}
                  <div className="flex items-center text-slate-500 text-sm mb-6">
                    <MapPin className="w-4 h-4 mr-2" />
                    {pkg.location}
                  </div>

                  {/* DATE BOX */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-8">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-2 text-slate-700 font-bold text-sm">
                        <HiOutlineCalendar className="text-cyan-600 text-xl" />
                        {pkg.dates}
                      </div>

                      <div className="text-[10px] uppercase font-black tracking-widest text-slate-400">
                        Departure
                      </div>

                    </div>

                  </div>

                  {/* BUTTON */}
                  <button className="mt-auto bg-cyan-500 hover:bg-black text-white py-4 rounded-2xl font-black text-sm uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2">

                    View Details
                    <ArrowRight className="w-4 h-4" />

                  </button>

                </div>

              </motion.div>

            ))}

          </AnimatePresence>

        </div>

      </section>

      {/* ================= HIGHLIGHTS ================= */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-5">
              Why Travel <span className="text-cyan-500">With Us</span>
            </h2>

            <p className="text-slate-500 max-w-2xl mx-auto">
              Experience premium adventures crafted by travel experts.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {highlights.map((item, i) => (

              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-slate-900 text-white rounded-[2.5rem] p-10"
              >

                <div className="bg-cyan-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-black mb-4">
                  {item.title}
                </h3>

                <p className="text-white/70 leading-relaxed">
                  {item.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= FAQ ================= */}
      <section className="py-24">

        <div className="max-w-4xl mx-auto px-4">

          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-5">
              Frequently Asked Questions
            </h2>

            <p className="text-slate-500">
              Everything you need before your next expedition.
            </p>

          </div>

          <div className="space-y-5">

            {faqs.map((faq, i) => (

              <div
                key={i}
                className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm"
              >

                <button className="w-full flex items-center justify-between p-6 md:p-8 text-left">

                  <span className="font-black text-slate-900 pr-4 text-sm md:text-lg">
                    {faq.q}
                  </span>

                  <ChevronDown className="w-5 h-5 text-cyan-600" />

                </button>

                <div className="px-6 md:px-8 pb-7">

                  <p className="text-slate-500 border-t pt-5 leading-relaxed">
                    {faq.a}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}
      <section className="px-4 pb-24">

        <div className="max-w-6xl mx-auto relative rounded-[3rem] overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600"
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />

          <div className="absolute inset-0 bg-black/70" />

          <div className="relative z-10 py-24 px-6 text-center">

            <Heart className="w-14 h-14 text-cyan-400 mx-auto mb-8" />

            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 uppercase tracking-tight">
              Your Next Adventure Starts Here
            </h2>

            <p className="text-white/70 max-w-2xl mx-auto mb-10 text-sm md:text-lg">
              Book your dream expedition today and create memories
              that will last forever.
            </p>

            <button className="bg-cyan-500 hover:bg-white hover:text-cyan-600 text-white px-10 md:px-12 py-5 rounded-2xl font-black text-base md:text-lg transition-all">

              Explore Trips

            </button>

          </div>

        </div>

      </section>

    </div>
  );
};

export default UpcomingExpeditions;