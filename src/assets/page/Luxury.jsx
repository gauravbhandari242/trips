import React, { useState } from "react";
import {
  HiOutlineSparkles,
  HiOutlineClock,
  HiOutlinePlus,
  HiOutlineShieldCheck,
  HiOutlineGlobeAlt,
  HiOutlineLightningBolt,
} from "react-icons/hi";

const LuxuryExperiences = () => {
  const [activeTab, setActiveTab] = useState("WILDLIFE");
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) =>
    setOpenFaq(openFaq === index ? null : index);

  // =========================
  // CATEGORY DATA
  // =========================
  const categoryData = {
    NORDIC: [
      {
        id: 101,
        title: "The Northern Horizon: Scandinavian Luxury",
        location: "Norway & Iceland",
        price: "5,40,000",
        duration: "7N/8D",
        img: "https://images.unsplash.com/photo-1531366930499-41f697b90d73?q=80&w=800",
      },
      {
        id: 102,
        title: "Arctic Glass Igloo Experience",
        location: "Finland",
        price: "4,20,000",
        duration: "5N/6D",
        img: "https://images.unsplash.com/photo-1494281258612-4aa393952936?q=80&w=800",
      },
      {
        id: 103,
        title: "Fjord Cruise Private Expedition",
        location: "Norway",
        price: "6,10,000",
        duration: "8N/9D",
        img: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=800",
      },
      {
        id: 104,
        title: "Blue Lagoon Luxury Retreat",
        location: "Iceland",
        price: "3,95,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1520106212299-d99c443e4568?q=80&w=800",
      },
    ],

    WILDLIFE: [
      {
        id: 1,
        title: "Kenya Elite Safari Expedition",
        location: "Africa",
        price: "4,50,000",
        duration: "5N/6D",
        img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800",
      },
      {
        id: 2,
        title: "South Africa Signature Safari",
        location: "Kruger",
        price: "3,80,000",
        duration: "10N/11D",
        img: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800",
      },
      {
        id: 3,
        title: "Kaziranga To Meghalaya Luxury",
        location: "India",
        price: "1,90,000",
        duration: "9N/10D",
        img: "https://images.unsplash.com/photo-1581012771300-224937651c42?q=80&w=800",
      },
      {
        id: 4,
        title: "Golden Triangle With Ranthambore",
        location: "Rajasthan",
        price: "2,25,000",
        duration: "7N/8D",
        img: "https://images.unsplash.com/photo-1585911011996-620bb9611f29?q=80&w=800",
      },
    ],

    WELLNESS: [
      {
        id: 5,
        title: "Bali Wellness: Balance & Reset",
        location: "Ubud",
        price: "2,10,000",
        duration: "5N/6D",
        img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800",
      },
      {
        id: 6,
        title: "Maldives: Rejuvenating Escape",
        location: "Private Island",
        price: "5,20,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800",
      },
      {
        id: 7,
        title: "Uttarakhand Retreat By Ganges",
        location: "Rishikesh",
        price: "1,10,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1545208393-2160295eb66e?q=80&w=800",
      },
      {
        id: 8,
        title: "Exclusive Kerala Ayurvedic Bliss",
        location: "Kerala",
        price: "1,85,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800",
      },
    ],

    "GRAND PRIX": [
      {
        id: 401,
        title: "Monaco GP Yacht Hospitality",
        location: "Monaco",
        price: "8,90,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800",
      },
      {
        id: 402,
        title: "Singapore GP Night Race Elite",
        location: "Singapore",
        price: "4,20,000",
        duration: "3N/4D",
        img: "https://images.unsplash.com/photo-1511733351957-2cdd64cdc58c?q=80&w=800",
      },
      {
        id: 403,
        title: "Yas Marina Abu Dhabi Luxury",
        location: "UAE",
        price: "3,50,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=800",
      },
      {
        id: 404,
        title: "Silverstone F1 Heritage Experience",
        location: "UK",
        price: "3,10,000",
        duration: "3N/4D",
        img: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=800",
      },
    ],

    FESTIVALS: [
      {
        id: 201,
        title: "Rio Carnival Private Box",
        location: "Brazil",
        price: "4,80,000",
        duration: "5N/6D",
        img: "https://images.unsplash.com/photo-1512403714402-921471313437?q=80&w=800",
      },
      {
        id: 202,
        title: "Cherry Blossom Premium Tour",
        location: "Japan",
        price: "5,10,000",
        duration: "7N/8D",
        img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800",
      },
      {
        id: 203,
        title: "Venice Masquerade Elite Access",
        location: "Italy",
        price: "3,90,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=800",
      },
      {
        id: 204,
        title: "Tomorrowland VVIP Experience",
        location: "Belgium",
        price: "6,50,000",
        duration: "4N/5D",
        img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=800",
      },
    ],

    ADVENTURE: [
      {
        id: 301,
        title: "Curated Self-Drive Himalayas",
        location: "India",
        price: "2,40,000",
        duration: "10N/11D",
        img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800",
      },
      {
        id: 302,
        title: "Patagonia Private Trekking",
        location: "Chile",
        price: "6,50,000",
        duration: "12N/13D",
        img: "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?q=80&w=800",
      },
      {
        id: 303,
        title: "Namibia Dune Fly-in Safari",
        location: "Namibia",
        price: "5,80,000",
        duration: "6N/7D",
        img: "https://images.unsplash.com/photo-1581333100576-b73bbe92c2cb?q=80&w=800",
      },
      {
        id: 304,
        title: "Iceland Super-Jeep Adventure",
        location: "Iceland",
        price: "4,10,000",
        duration: "5N/6D",
        img: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=800",
      },
    ],
  };

  const tabs = [
    "NORDIC",
    "WILDLIFE",
    "WELLNESS",
    "GRAND PRIX",
    "FESTIVALS",
    "ADVENTURE",
  ];

  return (
    <div className="bg-[#faf9f6] text-[#1a1a1a] overflow-x-hidden font-sans">
      
      {/* ========================================= */}
      {/* HERO SECTION (COMPRESSED LAPTOP HEIGHT) */}
      {/* ========================================= */}
      <section className="relative h-[260px] sm:h-[450px] md:h-[550px] lg:h-[60vh] xl:h-[400px] overflow-hidden flex items-center justify-center">
        
        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src="/3967-175963622_medium.mp4" type="video/mp4" />
        </video>

        {/* OVERLAYS */}
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-[#0f0f0f]/90"></div>

        {/* BLUR EFFECTS */}
        <div className="absolute top-6 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-6 right-10 w-48 h-48 sm:w-72 sm:h-72 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto pt-2 sm:pt-4">
          
          <span className="inline-flex items-center gap-1.5 px-4 py-1 sm:px-5 sm:py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-amber-400 tracking-[0.25em] sm:tracking-[0.4em] text-[8px] sm:text-[10px] md:text-xs uppercase mb-2 sm:mb-4 lg:mb-5 font-bold">
            <HiOutlineSparkles className="text-xs sm:text-base" />
            Limited Edition Travel
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic leading-none tracking-tight mb-2 sm:mb-4 lg:mb-5">
            The Art of
            <br />
            <span className="text-amber-400">Escape</span>
          </h1>

          <p className="max-w-md sm:max-w-xl lg:max-w-2xl mx-auto text-white/70 font-light text-[11px] sm:text-sm lg:text-base leading-normal sm:leading-relaxed mb-4 sm:mb-6 lg:mb-8">
            Curating rare journeys for those who seek the extraordinary.
            Every itinerary is a masterpiece of privacy, luxury, and cultural immersion.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-row items-center justify-center gap-3 sm:gap-4 max-w-xs sm:max-w-none mx-auto">
            <button className="flex-1 sm:flex-initial bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 sm:px-8 sm:py-3.5 rounded-full font-bold text-[9px] sm:text-xs tracking-[0.15em] sm:tracking-[0.25em] uppercase transition-all duration-300">
              Explore Trips
            </button>
            <button className="flex-1 sm:flex-initial border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white hover:text-black text-white px-4 py-2 sm:px-8 sm:py-3.5 rounded-full font-bold text-[9px] sm:text-xs tracking-[0.15em] sm:tracking-[0.25em] uppercase transition-all duration-300">
              Concierge
            </button>
          </div>
        </div>

        {/* BOTTOM FADE */}
        <div className="absolute bottom-0 left-0 w-full h-12 sm:h-24 bg-gradient-to-t from-[#faf9f6] to-transparent pointer-events-none"></div>
      </section>

      {/* ========================================= */}
      {/* TABS (STICKY) */}
      {/* ========================================= */}
      <div className="bg-white border-y border-gray-100 sticky top-0 z-50 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 flex justify-start md:justify-center gap-6 md:gap-16 py-4 sm:py-5">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[9px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] transition-all whitespace-nowrap pb-1 border-b-2 ${
                activeTab === tab
                  ? "border-amber-600 text-amber-600"
                  : "border-transparent text-gray-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ========================================= */}
      {/* CARD GRID */}
      {/* ========================================= */}
      <section className="max-w-[1440px] mx-auto py-10 sm:py-16 px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {categoryData[activeTab]?.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 rounded-lg sm:rounded-none"
            >
              <div className="relative h-[380px] sm:h-[480px] md:h-[500px] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-90"></div>

                <div className="absolute bottom-28 sm:bottom-32 left-5 sm:left-6 flex items-center gap-1.5 text-amber-400 text-[9px] sm:text-[10px] font-bold tracking-widest uppercase">
                  <HiOutlineClock className="text-xs sm:text-sm" />
                  <span>{item.duration}</span>
                </div>

                <div className="absolute bottom-6 sm:bottom-10 left-5 sm:left-6 right-5 sm:right-6 text-white">
                  <h3 className="text-lg sm:text-xl font-serif leading-tight mb-2 sm:mb-3 group-hover:text-amber-200 transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  <div className="w-6 h-[1px] bg-amber-500 mb-3 sm:mb-4 group-hover:w-full transition-all duration-500"></div>

                  <p className="text-[9px] sm:text-[10px] tracking-widest text-gray-400 uppercase font-medium">
                    {item.location}
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 bg-[#faf9f6] flex justify-between items-center border-t border-gray-100">
                <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Starting Price
                </span>
                <span className="text-xs sm:text-sm font-serif italic text-amber-800">
                  ₹{item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================= */}
      {/* EXPERIENCE DETAILS */}
      {/* ========================================= */}
      <section className="bg-white py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
            
            <div className="space-y-3">
              <HiOutlineGlobeAlt className="text-2xl sm:text-3xl text-amber-600 mx-auto md:mx-0" />
              <h4 className="text-lg sm:text-xl font-serif italic">Global Concierge</h4>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-light">
                Our network spans across 7 continents with premium luxury experiences.
              </p>
            </div>

            <div className="space-y-3">
              <HiOutlineShieldCheck className="text-2xl sm:text-3xl text-amber-600 mx-auto md:mx-0" />
              <h4 className="text-lg sm:text-xl font-serif italic">Safety & Privacy</h4>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-light">
                Elite security protocols and privacy-focused luxury travel experiences.
              </p>
            </div>

            <div className="space-y-3">
              <HiOutlineLightningBolt className="text-2xl sm:text-3xl text-amber-600 mx-auto md:mx-0" />
              <h4 className="text-lg sm:text-xl font-serif italic">Instant Transitions</h4>
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-light">
                No queues. No waiting. Just seamless premium journeys.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* FAQ */}
      {/* ========================================= */}
      <section className="bg-gray-50 py-16 sm:py-24 px-4 sm:px-6 border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif mb-8 sm:mb-12 italic text-center text-gray-800 tracking-tight">
            Essential Information
          </h2>

          <div className="space-y-3.5">
            {[
              { q: "How do I start my customization?", a: "Our team will schedule a private consultation." },
              { q: "Are international flights included?", a: "Yes, luxury flight bookings are available." },
              { q: "What is the group size?", a: "All journeys are completely private." },
            ].map((faq, index) => (
              <div key={index} className="bg-white border border-gray-100 shadow-sm rounded-lg sm:rounded-none">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-5 py-4 sm:px-8 sm:py-6 text-left flex justify-between items-center focus:outline-none"
                >
                  <span className="font-medium text-gray-700 text-xs sm:text-base">
                    {faq.q}
                  </span>
                  <HiOutlinePlus
                    className={`transition-transform text-amber-600 shrink-0 text-sm sm:text-base ${
                      openFaq === index ? "rotate-45" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 sm:px-8 sm:pb-8 text-gray-500 text-xs sm:text-sm leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* FOOTER */}
      {/* ========================================= */}
      <footer className="bg-[#1a1a1a] text-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-amber-500 tracking-[0.3em] sm:tracking-[0.5em] text-[9px] sm:text-[10px] uppercase block mb-4 sm:mb-6 font-bold">
            WanderOn Luxury Lifestyle
          </span>

          <h2 className="text-xl sm:text-3xl md:text-5xl font-serif italic mb-6 sm:mb-10 font-light leading-snug sm:leading-tight">
            Every journey tells a story.
            <br />
            Let us write yours.
          </h2>

          <button className="bg-amber-600 text-white px-8 py-3 sm:px-12 sm:py-4 rounded-full font-bold text-[10px] sm:text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300">
            Begin Your Legacy
          </button>
        </div>
      </footer>
    </div>
  );
};

export default LuxuryExperiences;