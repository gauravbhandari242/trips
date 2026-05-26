import React, { useState } from "react";

/**
 * Events & Festivals Page
 * Full Modern Responsive UI with SMOOTH Animations
 */

const EventsFestivalsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All Events");

  const festivals = [
    {
      name: "Holi Festival",
      location: "Mathura, India",
      date: "March 2027",
      img: "https://images.unsplash.com/photo-1544026330-843828945627?auto=format&fit=crop&q=80&w=800",
      category: "Cultural",
      description:
        "Experience the vibrant festival of colors in its most authentic form.",
    },
    {
      name: "Cherry Blossom",
      location: "Kyoto, Japan",
      date: "April 2027",
      img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800",
      category: "Nature",
      description:
        "Witness the magical pink blooms covering the historic streets of Kyoto.",
    },
    {
      name: "Tomorrowland",
      location: "Boom, Belgium",
      date: "July 2027",
      img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      category: "Music",
      description:
        "Join the world's biggest electronic dance music festival.",
    },
    {
      name: "Lantern Festival",
      location: "Chiang Mai, Thailand",
      date: "November 2026",
      img: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=800",
      category: "Religious",
      description:
        "A breathtaking display of thousands of lanterns lighting up the night sky.",
    },
    {
      name: "Rio Carnival",
      location: "Rio, Brazil",
      date: "February 2027",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
      category: "Cultural",
      description:
        "Dance through the streets with vibrant costumes and endless music.",
    },
    {
      name: "Coachella",
      location: "California, USA",
      date: "April 2027",
      img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800",
      category: "Music",
      description:
        "One of the most iconic music and arts festivals in the world.",
    },
  ];

  const filteredFestivals =
    activeCategory === "All Events"
      ? festivals
      : festivals.filter((event) => event.category === activeCategory);

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 overflow-x-hidden antialiased">
      
      {/* ================================================= */}
      {/* HERO SECTION - Updated to 40vh */}
      {/* ================================================= */}
      <section className="relative h-[50vh] overflow-hidden flex items-center justify-center bg-slate-900">

        {/* VIDEO BACKGROUND */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110 opacity-70"
        >
          <source src="/120679-721759754_medium.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/50 z-10"></div>

        {/* CONTENT */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">

          <span className="inline-block text-cyan-400 text-[10px] font-black uppercase tracking-[0.3em] mb-3">
            World Festivals 2027
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-none">
            Explore The
            <span className="block text-cyan-400">
              Biggest Festivals
            </span>
          </h1>

          <p className="mt-4 text-white/80 text-xs md:text-base leading-relaxed max-w-xl mx-auto hidden sm:block">
            Discover breathtaking cultural celebrations, music festivals,
            spiritual gatherings, and unforgettable experiences across the globe.
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button className="bg-cyan-500 hover:bg-cyan-400 active:scale-98 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all shadow-xl shadow-cyan-500/20">
              Explore Events
            </button>
            <button className="border border-white/30 text-white px-6 py-3 rounded-2xl font-bold text-xs backdrop-blur-md hover:bg-white/10 active:scale-98 transition-all">
              Watch Highlights
            </button>
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* FILTER SECTION (Horizontal Touch Scroll on Mobile) */}
      {/* ================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 relative z-30">
        <div className="bg-white p-3 sm:p-4 rounded-2xl sm:rounded-[2.5rem] shadow-xl border border-slate-100 flex items-center justify-start lg:justify-center gap-2 sm:gap-3 overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-none [scrollbar-width:none] [-webkit-overflow-scrolling:touch]">

          {[
            "All Events",
            "Cultural",
            "Music",
            "Nature",
            "Religious",
          ].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-black transition-all duration-300 active:scale-95 inline-block ${
                activeCategory === cat
                  ? "bg-cyan-500 text-white shadow-lg shadow-cyan-200 scale-102"
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ================================================= */}
      {/* FEATURED EVENTS */}
      {/* ================================================= */}
      <section className="max-w-7xl mx-auto mt-12 sm:mt-24 px-4 sm:px-6">

        <div className="flex items-center gap-3 sm:gap-4 mb-10 sm:mb-14">
          <div className="w-1.5 sm:w-2 h-10 sm:h-12 bg-cyan-500 rounded-full"></div>
          <div>
            <p className="uppercase text-cyan-600 text-[10px] sm:text-xs font-black tracking-[0.25em] mb-1">
              Featured
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
              Trending Festivals
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10">
          {filteredFestivals.length > 0 ? (
            filteredFestivals.map((event, idx) => (
              <div
                key={idx}
                className="group bg-slate-50 rounded-[2rem] sm:rounded-[3rem] overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row"
              >
                {/* IMAGE */}
                <div className="w-full md:w-1/2 h-56 sm:h-72 md:h-full min-h-[240px] md:min-h-0 overflow-hidden relative">
                  <img
                    src={event.img}
                    alt={event.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 md:hidden bg-white/90 backdrop-blur-sm text-cyan-700 font-black text-[9px] tracking-widest px-3 py-1.5 rounded-lg uppercase shadow-sm">
                    {event.category}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <span className="hidden md:block text-cyan-600 font-black text-[10px] uppercase tracking-[0.3em] mb-2.5">
                      {event.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-800 mb-3 sm:mb-4">
                      {event.name}
                    </h3>
                    <p className="text-slate-500 leading-relaxed text-xs sm:text-sm">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 sm:mb-5 space-y-1">
                      <div className="flex items-center gap-1.5">📍 {event.location}</div>
                      <div className="flex items-center gap-1.5">📅 {event.date}</div>
                    </div>
                    <button className="w-full py-3.5 bg-slate-900 hover:bg-cyan-500 text-white rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black uppercase tracking-widest transition-all shadow-md active:scale-98">
                      Explore Trip
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-200 rounded-3xl sm:rounded-[3rem] bg-slate-50/50">
              <p className="text-slate-400 text-xs sm:text-sm font-bold uppercase tracking-widest">
                No events found
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ================================================= */}
      {/* CATEGORY CARDS */}
      {/* ================================================= */}
      <section className="max-w-7xl mx-auto mt-20 sm:mt-32 px-4 sm:px-6">

        <div className="text-center mb-10 sm:mb-16">
          <p className="uppercase text-cyan-600 font-black tracking-[0.3em] text-[10px] sm:text-xs mb-2 sm:mb-3">
            Browse Experiences
          </p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            Explore By Category
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              title: "Music Festivals",
              image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800",
            },
            {
              title: "Cultural Events",
              image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800",
            },
            {
              title: "Nature Festivals",
              image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=800",
            },
            {
              title: "Spiritual Gatherings",
              image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&q=80&w=800",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative h-[320px] sm:h-[400px] rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                <h3 className="text-white text-xl sm:text-2xl font-black mb-3 sm:mb-4 tracking-tight">
                  {item.title}
                </h3>
                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2.5 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-widest hover:bg-cyan-500 hover:border-cyan-500 transition-all active:scale-95">
                  Explore Items
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================= */}
      {/* NEWSLETTER */}
      {/* ================================================= */}
      <section className="max-w-7xl mx-auto mt-20 sm:mt-32 px-4 sm:px-6 mb-16 sm:mb-24">
        <div className="bg-slate-900 rounded-[2rem] sm:rounded-[4rem] p-8 sm:p-14 md:p-20 relative overflow-hidden shadow-2xl">

          {/* BACKGROUND DECORATIONS */}
          <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-72 sm:h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <p className="uppercase text-cyan-400 font-black tracking-[0.3em] text-[10px] sm:text-xs mb-3 sm:mb-5">
              Newsletter
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-6 tracking-tight leading-tight">
              Never Miss A Celebration
            </h2>
            <p className="text-slate-400 text-xs sm:text-base mb-8 sm:mb-10 leading-relaxed px-1 sm:px-4">
              Get exclusive access to upcoming global festivals, early-bird tickets, travel guides, and premium event experiences directly in your inbox.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-xl mx-auto w-full">
              <input
                type="email"
                placeholder="Enter your email address..."
                className="w-full bg-white/5 border border-white/10 px-5 py-4 sm:px-6 sm:py-4.5 rounded-xl sm:rounded-2xl text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
              <button className="w-full sm:w-auto whitespace-nowrap bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 sm:py-4.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black uppercase tracking-widest transition-all shadow-xl shadow-cyan-500/20 active:scale-98">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}
      <footer className="py-8 sm:py-12 border-t border-slate-100 text-center px-4">
        <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-black text-slate-400">
          WanderOn Festivals Portal • 2027 Edition
        </p>
      </footer>
    </div>
  );
};

export default EventsFestivalsPage;