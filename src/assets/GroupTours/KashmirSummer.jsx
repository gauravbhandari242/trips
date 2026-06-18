import toast from 'react-hot-toast';
import React, { useEffect, useState } from "react";
import { Sun, Wind, Compass, Mountain, Calendar, UtensilsCrossed, Info, ChevronDown, MapPin, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const FALLBACK = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800";

const highlights = [
  { id: 1, title: "Gulmarg Gondola Ride", desc: "Experience the world's second-highest cable car.", img: "/0011.jpg", category: "Adventure", price: "12,500", location: "Gulmarg", days: "4 Days / 3 Nights" },
  { id: 2, title: "Dal Lake Shikara Stay", desc: "Luxury wooden houseboat stay on Dal Lake.", img: "/001.jpg", category: "Relaxation", price: "9,800", location: "Srinagar", days: "3 Days / 2 Nights" },
  { id: 3, title: "Betaab Valley Trek", desc: "Beautiful green meadows and crystal streams.", img: "/006.jpg", category: "Nature", price: "15,000", location: "Pahalgam", days: "5 Days / 4 Nights" },
  { id: 4, title: "Sonmarg Glacier Tour", desc: "Explore Thajiwas glacier and snowy landscapes.", img: "/004.jpg", category: "Adventure", price: "11,000", location: "Sonmarg", days: "4 Days / 3 Nights" },
  { id: 5, title: "Aru Valley Camping", desc: "Camping under the stars surrounded by lush valleys.", img: "/0013.jpg", category: "Camping", price: "13,500", location: "Aru Valley", days: "3 Days / 2 Nights" },
  { id: 6, title: "Tulip Garden Tour", desc: "Visit Asia's largest tulip garden in full bloom.", img: "/0012.jpg", category: "Nature", price: "8,500", location: "Srinagar", days: "2 Days / 1 Night" },
  { id: 7, title: "Houseboat Honeymoon", desc: "Romantic luxury stay with candlelight dinner on Dal Lake.", img: "/002.jpg", category: "Luxury", price: "18,500", location: "Dal Lake", days: "4 Days / 3 Nights" },
  { id: 8, title: "Yusmarg Day Escape", desc: "Explore hidden pine forests and peaceful meadows.", img: "/003.jpg", category: "Nature", price: "10,000", location: "Yusmarg", days: "2 Days / 1 Night" },
  { id: 9, title: "Snow Jeep Safari", desc: "Thrilling off-road ride through snowy mountain routes.", img: "/005.jpg", category: "Adventure", price: "14,500", location: "Gulmarg", days: "3 Days / 2 Nights" },
  { id: 10, title: "Pahalgam Riverside Stay", desc: "Luxury riverside cottages with mountain views.", img: "https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800", category: "Relaxation", price: "16,000", location: "Pahalgam", days: "5 Days / 4 Nights" },
  { id: 11, title: "Kashmir Photography Tour", desc: "Capture breathtaking valleys, lakes and local culture.", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800", category: "Photography", price: "19,000", location: "Kashmir Valley", days: "6 Days / 5 Nights" },
  { id: 12, title: "Lidder River Rafting", desc: "Exciting white water rafting adventure in Lidder River.", img: "https://images.unsplash.com/photo-1533130061792-64b345e4a833?q=80&w=800", category: "Adventure", price: "12,000", location: "Pahalgam", days: "2 Days / 1 Night" },
];

const foodItems = [
  { name: "Rogan Josh", desc: "Authentic Kashmiri lamb curry.", img: "/0014.jpg" },
  { name: "Wazwan Chicken", desc: "Traditional Kashmiri feast chicken.", img: "/0015.jpg" },
  { name: "Dum Aloo", desc: "Spicy Kashmiri potato curry.", img: "/0016.jpg" },
  { name: "Kahwa Tea", desc: "Saffron infused Kashmiri tea.", img: "/0017.jpg" },
];

const faqs = [
  { q: "Best month for Kashmir summer?", a: "April to June is the perfect season with pleasant weather and blooming gardens." },
  { q: "Is Kashmir safe for tourists?", a: "Yes, major tourist destinations are safe and welcoming for travelers." },
  { q: "What should I pack?", a: "Carry light clothes for daytime and a jacket for cool evenings." },
  { q: "Mobile network availability?", a: "Airtel, Jio and BSNL postpaid SIMs work best in Kashmir." },
];

const KashmirSummer = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showBookingPage, setShowBookingPage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingData, setBookingData] = useState({ fullName: "", email: "", phone: "", travelDate: "", message: "" });
  const [dbTrips, setDbTrips] = useState([]);
  const [loadingDb, setLoadingDb] = useState(true);

  // Fetch Kashmir packages dynamically from MongoDB
  useEffect(() => {
    const getKashmirTrips = async () => {
      setLoadingDb(true);
      try {
        const response = await fetch(`${API_URL}/api/trips`);
        const result = await response.json();
        if (result.success) {
          const kashmirTrips = result.data.filter(t => 
            (t.location && t.location.toLowerCase().includes("kashmir")) ||
            (t.title && t.title.toLowerCase().includes("kashmir"))
          );
          setDbTrips(kashmirTrips);
        }
      } catch (err) {
        console.error("Error fetching Kashmir trips:", err);
      } finally {
        setLoadingDb(false);
      }
    };
    getKashmirTrips();
  }, []);

  const dbHighlights = dbTrips.map(t => ({
    id: t._id,
    title: t.title,
    desc: t.description || "Breathtaking summer adventure in Kashmir.",
    img: t.image || t.mainImage || FALLBACK,
    category: t.category || "Nature",
    price: t.price?.toLocaleString('en-IN') || "N/A",
    location: t.location || "Kashmir",
    days: t.duration || "Custom"
  }));

  const allHighlights = dbHighlights.length > 0 ? dbHighlights : highlights;

  const handleChange = (e) => setBookingData({ ...bookingData, [e.target.name]: e.target.value });

  useEffect(() => {
    document.body.style.overflow = showBookingPage ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [showBookingPage]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!bookingData.fullName || !bookingData.email || !bookingData.phone || !bookingData.travelDate) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      setIsSubmitting(true);
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...bookingData,
          tripName: selectedTrip?.name,
          tripPrice: selectedTrip?.price,
          tripLocation: selectedTrip?.location || "Kashmir",
          tripCategory: selectedTrip?.category,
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
      toast.error("Server Error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative h-[40vh] sm:h-[55vh] flex items-center justify-center overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/mixkit-waterfall-in-forest-2213-hd-ready.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-[10px] sm:text-xs uppercase tracking-widest font-bold mb-5">
              <Sun className="w-3 h-3 text-yellow-300" /> Heaven On Earth
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-serif text-white leading-tight text-center">
              Kashmir <span className="block italic text-sky-200 font-light mt-1">Summer Escape</span>
            </h1>
            <p className="max-w-xl mx-auto text-white/80 text-xs sm:text-sm leading-relaxed mt-3">
              Explore breathtaking valleys, alpine lakes, snowy peaks and timeless beauty of Kashmir.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="-mt-8 sm:-mt-10 relative z-20 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
            {[
              { icon: <Wind className="w-4 h-4" />, title: "Temperature", value: "15°C - 25°C" },
              { icon: <Calendar className="w-4 h-4" />, title: "Best Time", value: "Apr - Jun" },
              { icon: <Compass className="w-4 h-4" />, title: "Vibe", value: "Peaceful" },
              { icon: <Mountain className="w-4 h-4" />, title: "Adventures", value: "Peaks" },
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ y: -3 }}
                className="bg-white rounded-xl sm:rounded-2xl px-3 py-3 sm:px-5 sm:py-4 shadow-md border border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 transition-all duration-300">
                <div className="bg-sky-50 text-sky-600 w-fit p-2 sm:p-3 rounded-lg">{item.icon}</div>
                <div>
                  <p className="text-[8px] sm:text-[10px] uppercase text-slate-400 font-bold tracking-wide">{item.title}</p>
                  <h3 className="text-[11px] sm:text-sm font-black text-slate-900 mt-0.5">{item.value}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-slate-900">
              Summer <span className="italic text-sky-500"> Specials</span>
            </h2>
            <p className="text-slate-500 mt-4 text-sm sm:text-base">Handpicked experiences across Kashmir Valley</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {loadingDb && dbTrips.length === 0 ? (
              <div className="col-span-full py-12 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-100 shadow-sm">
                <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-slate-500 text-sm font-bold">Checking packages...</p>
              </div>
            ) : (
              allHighlights.map((pkg) => (
                <motion.div key={pkg.id} whileHover={{ y: -8 }}
                  className="bg-white rounded-[28px] overflow-hidden border border-slate-100 shadow-md flex flex-col justify-between">
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <img src={pkg.img} alt={pkg.title}
                        className="w-full h-full object-cover hover:scale-110 transition duration-700"
                        onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK; }}
                      />
                      <div className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-[10px] font-bold">{pkg.category}</div>
                    </div>
                    <div className="p-5 pb-2">
                      <div className="flex items-center gap-1 text-slate-500 text-xs mb-2">
                        <MapPin className="w-3 h-3" />{pkg.location}
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{pkg.title}</h3>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">{pkg.desc}</p>
                    </div>
                  </div>
                  <div className="p-5 pt-0">
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div>
                        <p className="text-[9px] uppercase text-slate-400 font-bold">Starting From</p>
                        <h4 className="text-xl font-black text-sky-600">₹{pkg.price}</h4>
                      </div>
                      <button onClick={() => { setSelectedTrip({ name: pkg.title, days: pkg.days, price: pkg.price, category: pkg.category, image: pkg.img, location: pkg.location, details: pkg.desc }); setShowBookingPage(true); }}
                        className="w-11 h-11 rounded-xl bg-sky-500 hover:bg-slate-900 text-white flex items-center justify-center transition-all duration-300 hover:scale-110">
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── FOOD ── */}
      <section className="py-16 sm:py-24 bg-white px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
              <UtensilsCrossed className="w-4 h-4" /> Wazwan Cuisine
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif">
              Taste Of <span className="italic text-orange-500"> Kashmir</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {foodItems.map((food, i) => (
              <div key={i}>
                <div className="overflow-hidden rounded-3xl h-44 sm:h-64 shadow-lg">
                  <img src={food.img} alt={food.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                    onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK; }}
                  />
                </div>
                <div className="mt-4">
                  <h4 className="font-bold text-slate-900 text-sm sm:text-lg">{food.name}</h4>
                  <p className="text-xs sm:text-sm text-slate-500">{food.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 sm:py-24 bg-slate-50 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="bg-sky-600 p-3 rounded-2xl text-white"><Info className="w-6 h-6" /></div>
            <h2 className="text-3xl sm:text-4xl font-serif text-slate-900">Good To <span className="italic text-sky-500"> Know</span></h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 md:p-7 text-left gap-4">
                  <span className="font-bold text-sm sm:text-base text-slate-800">{faq.q}</span>
                  <ChevronDown className={`flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="px-5 md:px-7 pb-6 text-sm text-slate-500 leading-relaxed">
                      {faq.a}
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
      )}

    </div>
  );
};

export default KashmirSummer;