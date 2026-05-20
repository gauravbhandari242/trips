import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Wind,
  Compass,
  Mountain,
  Calendar,
  Coffee,
  Ship,
  UtensilsCrossed,
  Info,
  ChevronDown,
  MapPin,
  Star,
  X,
  User,
  Phone,
  Mail,
  Send,
  MessageSquare
} from "lucide-react";

const KashmirSummer = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null); // Contact Modal State
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", notes: "" });

  // =========================
  // SUMMER SPECIALS
  // =========================
  const highlights = [
    {
      id: 1,
      title: "Gulmarg Gondola Ride",
      desc: "Experience the world's second-highest cable car.",
      img: "/0011.jpg",
      category: "Adventure",
      price: "12,500",
      location: "Gulmarg",
    },
    {
      id: 2,
      title: "Dal Lake Shikara Stay",
      desc: "Luxury wooden houseboat stay on Dal Lake.",
      img: "/001.jpg",
      category: "Relaxation",
      price: "9,800",
      location: "Srinagar",
    },
    {
      id: 3,
      title: "Betaab Valley Trek",
      desc: "Beautiful green meadows and crystal streams.",
      img: "/006.jpg",
      category: "Nature",
      price: "15,000",
      location: "Pahalgam",
    },
    {
      id: 4,
      title: "Sonmarg Glacier Tour",
      desc: "Explore Thajiwas glacier and snowy landscapes.",
      img: "/004.jpg",
      category: "Adventure",
      price: "11,000",
      location: "Sonmarg",
    },
    {
      id: 5,
      title: "Tulip Garden Visit",
      desc: "Witness Asia’s largest tulip garden in bloom.",
      img: "/0012.jpg",
      category: "Nature",
      price: "8,500",
      location: "Srinagar",
    },
    {
      id: 6,
      title: "Aru Valley Camping",
      desc: "Camping under the stars in scenic Aru Valley.",
      img: "/0013.jpg",
      category: "Adventure",
      price: "13,500",
      location: "Pahalgam",
    },
    {
      id: 7,
      title: "Yusmarg Day Trip",
      desc: "Hidden paradise surrounded by pine forests.",
      img: "/004.jpg",
      category: "Nature",
      price: "10,000",
      location: "Yusmarg",
    },
    {
      id: 8,
      title: "Houseboat Honeymoon",
      desc: "Romantic luxury stay with lake views.",
      img: "/002.jpg",
      category: "Relaxation",
      price: "18,500",
      location: "Dal Lake",
    },
  ];

  // =========================
  // FOOD ITEMS
  // =========================
  const foodItems = [
    {
      name: "Rogan Josh",
      desc: "Authentic Kashmiri lamb curry.",
      img: "/0014.jpg",
    },
    {
      name: "Wazwan Chicken",
      desc: "Traditional Kashmiri feast chicken.",
      img: "/0015.jpg",
    },
    {
      name: "Dum Aloo",
      desc: "Spicy Kashmiri potato curry.",
      img: "/0016.jpg",
    },
    {
      name: "Kahwa Tea",
      desc: "Saffron infused Kashmiri tea.",
      img: "/0017.jpg",
    },
  ];

  // =========================
  // FAQ
  // =========================
  const faqs = [
    {
      q: "Best month for Kashmir summer?",
      a: "April to June is the perfect season with pleasant weather and blooming gardens.",
    },
    {
      q: "Is Kashmir safe for tourists?",
      a: "Yes, major tourist destinations are safe and welcoming for travelers.",
    },
    {
      q: "What should I pack?",
      a: "Carry light clothes for day time and a jacket for cool evenings.",
    },
    {
      q: "Mobile network availability?",
      a: "Airtel, Jio and BSNL postpaid SIMs work best in Kashmir.",
    },
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Inquiry Data Submitted:", { package: selectedPackage.title, ...formData });
    alert(`Thank you ${formData.name}! Your request for ${selectedPackage.title} has been logged.`);
    setSelectedPackage(null);
    setFormData({ name: "", phone: "", email: "", notes: "" });
  };

  return (
    <div className="bg-[#f8fafc] font-sans overflow-hidden min-h-screen">

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[80vh] md:h-screen flex items-center justify-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/mixkit-waterfall-in-forest-2213-hd-ready.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center px-4">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs uppercase tracking-widest font-bold mb-5">
              <Sun className="w-4 h-4 text-yellow-300" />
              Heaven On Earth
            </span>

            <h1 className="text-5xl md:text-8xl font-serif text-white leading-tight">
              Kashmir
              <span className="block italic text-sky-200 font-light">
                Summer Escape
              </span>
            </h1>

            <p className="max-w-2xl mx-auto mt-5 text-white/80 text-sm md:text-lg">
              Explore the breathtaking valleys, alpine lakes, houseboats, snowy peaks and timeless beauty of Kashmir.
            </p>

            <button className="mt-8 bg-white text-slate-900 px-7 py-3 rounded-full font-bold hover:scale-105 transition">
              Explore Trips
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="-mt-16 relative z-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Wind className="w-5 h-5" />, title: "Temperature", value: "15°C - 25°C" },
            { icon: <Calendar className="w-5 h-5" />, title: "Best Time", value: "April - June" },
            { icon: <Compass className="w-5 h-5" />, title: "Vibe", value: "Peaceful" },
            { icon: <Mountain className="w-5 h-5" />, title: "Adventures", value: "Lakes & Peaks" },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-3xl p-5 shadow-xl border border-slate-100">
              <div className="bg-sky-100 text-sky-600 w-fit p-3 rounded-2xl mb-4">
                {item.icon}
              </div>
              <p className="text-xs uppercase text-slate-400 font-bold mb-1">{item.title}</p>
              <h3 className="font-bold text-slate-900">{item.value}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PACKAGES ================= */}
      <section className="py-20 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-6xl font-serif text-slate-900">
              Summer
              <span className="italic text-sky-500"> Specials</span>
            </h2>
            <p className="text-slate-500 mt-4">Handpicked experiences across Kashmir Valley</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {highlights.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  whileHover={{ y: -8 }}
                  className="group bg-white rounded-[28px] overflow-hidden shadow-md border border-slate-100 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 sm:h-56 overflow-hidden">
                      <img
                        src={pkg.img}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold">
                        {pkg.category}
                      </div>
                    </div>

                    <div className="p-5 pb-2">
                      <div className="flex items-center gap-1 text-slate-500 text-xs mb-2">
                        <MapPin className="w-3 h-3" />
                        {pkg.location}
                      </div>
                      <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-sky-600 transition-colors">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 mb-4">{pkg.desc}</p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div>
                        <p className="text-[9px] uppercase text-slate-400 font-bold">Starting From</p>
                        <h4 className="text-lg md:text-xl font-black text-sky-600">₹{pkg.price}</h4>
                      </div>
                      {/* Open contact modal on dynamic click */}
                      <button 
                        onClick={() => setSelectedPackage(pkg)} 
                        className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-sky-600 shadow-sm transition active:scale-95"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ================= FOOD SECTION ================= */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
              <UtensilsCrossed className="w-4 h-4" />
              Wazwan Cuisine
            </span>
            <h2 className="text-4xl md:text-6xl font-serif">
              Taste Of
              <span className="italic text-orange-500"> Kashmir</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {foodItems.map((food, i) => (
              <div key={i} className="group">
                <div className="overflow-hidden rounded-3xl h-40 md:h-72 shadow-lg">
                  <img
                    src={food.img}
                    alt={food.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>
                <div className="mt-4">
                  <h4 className="font-bold text-slate-900 text-lg">{food.name}</h4>
                  <p className="text-sm text-slate-500">{food.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CULTURE SECTION ================= */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-sky-900 rounded-[40px] p-8 md:p-16 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-bold mb-6">
                <Star className="w-4 h-4 text-yellow-300" />
                Kashmiri Heritage
              </span>
              <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-6">
                The Soul Of
                <span className="italic font-light block text-sky-200">Kashmir</span>
              </h2>
              <p className="text-white/70 mb-8">
                Discover ancient traditions, warm hospitality, handcrafted Pashmina shawls and aromatic Kahwa tea.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-5 rounded-2xl">
                  <Coffee className="text-sky-300 mb-3" />
                  <h4 className="font-bold text-white">Kahwa Tea</h4>
                </div>
                <div className="bg-white/10 p-5 rounded-2xl">
                  <Ship className="text-sky-300 mb-3" />
                  <h4 className="font-bold text-white">Houseboats</h4>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/0018.jpg"
                alt="Kashmir"
                className="rounded-[30px] h-[500px] w-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="py-20 bg-slate-50 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="bg-sky-600 p-3 rounded-2xl text-white">
              <Info className="w-6 h-6" />
            </div>
            <h2 className="text-4xl font-serif text-slate-900">
              Good To
              <span className="italic text-sky-500"> Know</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 md:p-7 text-left"
                >
                  <span className="font-bold text-slate-800">{faq.q}</span>
                  <ChevronDown className={`transition ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-5 pb-5 md:px-7 md:pb-7"
                    >
                      <p className="text-slate-500 border-t pt-4">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BOOKING CONTACT MODAL COMPONENT ================= */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-sky-800 to-sky-950 p-6 text-white relative">
                <button 
                  onClick={() => setSelectedPackage(null)}
                  className="absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-sky-500/20 px-3 py-1 rounded-full text-sky-200">
                  Booking Inquiry
                </span>
                <h3 className="text-xl md:text-2xl font-serif mt-2">{selectedPackage.title}</h3>
                <p className="text-xs text-sky-200/80 mt-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {selectedPackage.location} • Starting at ₹{selectedPackage.price}
                </p>
              </div>

              {/* Form Content */}
              <form onSubmit={handleBookingSubmit} className="p-6 md:p-8 space-y-4">
                <div>
                  <label className="block text-xs uppercase text-slate-400 font-bold mb-2">Your Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      placeholder="Enter full name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase text-slate-400 font-bold mb-2">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="tel" 
                        required
                        placeholder="Mobile number"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase text-slate-400 font-bold mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="email" 
                        required
                        placeholder="Email ID"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase text-slate-400 font-bold mb-2">Special Notes / Requirements</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                    <textarea 
                      rows="3"
                      placeholder="Travel dates, group size, or custom requests..."
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium resize-none"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white py-4 rounded-2xl font-bold transition shadow-lg shadow-sky-100 flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Booking Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default KashmirSummer;