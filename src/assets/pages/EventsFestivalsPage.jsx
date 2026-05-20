import React, { useState } from "react";

/**
 * Events & Festivals Page
 * Full Modern UI with VIDEO HERO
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
    <div className="bg-white min-h-screen font-sans text-slate-900 overflow-x-hidden">
      
      {/* ================================================= */}
      {/* HERO SECTION */}
      {/* ================================================= */}

      <section className="relative h-[80vh] md:h-screen overflow-hidden flex items-center justify-center">

        {/* VIDEO BACKGROUND */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/120679-721759754_medium.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

          <span className="inline-block px-6 py-3 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-black uppercase tracking-[0.3em] mb-8 backdrop-blur-md">
            World Festivals 2027
          </span>

          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white leading-none mb-8">
            Explore The
            <br />
            <span className="text-cyan-400 italic">
              Biggest Festivals
            </span>
          </h1>

          <p className="text-white/70 text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Discover breathtaking cultural celebrations, music festivals,
            spiritual gatherings, and unforgettable experiences across the globe.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-2xl">
              Explore Events
            </button>

            <button className="border border-white/20 text-white px-10 py-4 rounded-2xl font-bold backdrop-blur-md hover:bg-white/10 transition-all">
              Watch Highlights
            </button>
          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* FILTER SECTION */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto px-6 -mt-14 relative z-30">
        <div className="bg-white p-5 md:p-6 rounded-[2rem] shadow-2xl border border-slate-100 flex flex-wrap justify-center gap-3 md:gap-5">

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
              className={`px-8 py-3 rounded-full text-sm font-black transition-all duration-300 active:scale-95 ${
                activeCategory === cat
                  ? "bg-cyan-500 text-white shadow-lg shadow-cyan-200 scale-105"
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

      <section className="max-w-7xl mx-auto mt-24 px-6">

        <div className="flex items-center gap-4 mb-14">
          <div className="w-2 h-12 bg-cyan-500 rounded-full"></div>

          <div>
            <p className="uppercase text-cyan-600 text-xs font-black tracking-[0.3em] mb-2">
              Featured
            </p>

            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              Trending Festivals
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {filteredFestivals.length > 0 ? (
            filteredFestivals.map((event, idx) => (
              <div
                key={idx}
                className="group bg-slate-50 rounded-[3rem] overflow-hidden border border-slate-100 hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row"
              >

                {/* IMAGE */}
                <div className="md:w-1/2 h-80 overflow-hidden">
                  <img
                    src={event.img}
                    alt={event.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* CONTENT */}
                <div className="md:w-1/2 p-8 flex flex-col justify-between">

                  <div>

                    <span className="text-cyan-600 font-black text-[10px] uppercase tracking-[0.3em] block mb-3">
                      {event.category}
                    </span>

                    <h3 className="text-3xl font-black mb-5">
                      {event.name}
                    </h3>

                    <p className="text-slate-500 leading-relaxed text-sm mb-8">
                      {event.description}
                    </p>

                  </div>

                  <div>

                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                      📍 {event.location}
                      <br />
                      📅 {event.date}
                    </div>

                    <button className="w-full py-4 bg-slate-900 hover:bg-cyan-500 text-white rounded-2xl font-black uppercase tracking-widest transition-all">
                      Explore Trip
                    </button>

                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 rounded-[3rem]">
              <p className="text-slate-400 font-bold uppercase tracking-widest">
                No events found
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ================================================= */}
      {/* CATEGORY CARDS */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto mt-32 px-6">

        <div className="text-center mb-16">
          <p className="uppercase text-cyan-600 font-black tracking-[0.3em] text-xs mb-4">
            Experiences
          </p>

          <h2 className="text-4xl md:text-6xl font-black tracking-tight">
            Browse By Category
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {[
            {
              title: "Music Festivals",
              image:
                "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800",
            },
            {
              title: "Cultural Events",
              image:
                "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800",
            },
            {
              title: "Nature Festivals",
              image:
                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=800",
            },
            {
              title: "Spiritual Gatherings",
              image:
                "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&q=80&w=800",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative h-[420px] rounded-[2rem] overflow-hidden shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl font-black mb-4">
                  {item.title}
                </h3>

                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-cyan-500 transition-all">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================= */}
      {/* NEWSLETTER */}
      {/* ================================================= */}

      <section className="max-w-7xl mx-auto mt-32 px-6 mb-24">

        <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 relative overflow-hidden">

          {/* DECORATION */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center">

            <p className="uppercase text-cyan-400 font-black tracking-[0.3em] text-xs mb-5">
              Newsletter
            </p>

            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              Never Miss
              <br />
              A Celebration
            </h2>

            <p className="text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Get exclusive access to upcoming global festivals,
              early-bird tickets, travel guides, and premium event experiences.
            </p>

            <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">

              <input
                type="email"
                placeholder="Enter your email address..."
                className="flex-1 bg-white/5 border border-white/10 px-8 py-5 rounded-3xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
              />

              <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-10 py-5 rounded-3xl font-black uppercase tracking-widest transition-all shadow-xl shadow-cyan-500/20">
                Subscribe
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <footer className="py-12 border-t border-slate-100 text-center">
        <p className="text-[10px] uppercase tracking-[0.3em] font-black text-slate-400">
          TravelTales Festivals Portal • 2027 Edition
        </p>
      </footer>
    </div>
  );
};

export default EventsFestivalsPage;