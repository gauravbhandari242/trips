import React, { useState } from "react";
import {
  MapPin,
  ArrowRight,
  Plus,
  Minus,
  X,
} from "lucide-react";

// =========================
// TRIPS DATA
// =========================
const UPCOMING_TRIPS = [
  {
    id: 1,
    title: "Spiti Valley Winter",
    location: "Himachal",
    category: "India",
    price: "24,999",
    image:
      "https://images.unsplash.com/photo-1589308454675-738981e7d23d?auto=format&fit=crop&q=80&w=800",
    badge: "Popular",
    details:
      "Explore snowy villages, frozen waterfalls, monasteries, and breathtaking Himalayan landscapes.",
  },

  {
    id: 2,
    title: "Meghalaya Expedition",
    location: "Shillong",
    category: "India",
    price: "18,500",
    image:
      "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&q=80&w=800",
    badge: "Best Seller",
    details:
      "Visit waterfalls, living root bridges, caves, and beautiful green valleys.",
  },

  {
    id: 3,
    title: "Rajasthan Royal Tour",
    location: "Jaisalmer",
    category: "India",
    price: "12,000",
    image:
      "https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&q=80&w=800",
    badge: "Cultural",
    details:
      "Enjoy desert camps, camel safari, forts, palaces, and traditional Rajasthani culture.",
  },

  {
    id: 4,
    title: "Kerala Backwaters",
    location: "Alleppey",
    category: "India",
    price: "15,500",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800",
    badge: "Relaxing",
    details:
      "Experience luxury houseboats, coconut lagoons, Kathakali shows, and authentic cuisine.",
  },

  {
    id: 5,
    title: "Bali Luxury Getaway",
    location: "Indonesia",
    category: "International",
    price: "45,500",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
    badge: "International",
    details:
      "Luxury resorts, beach clubs, waterfalls, temples, and tropical vibes.",
  },

  {
    id: 6,
    title: "Vietnam Highlights",
    location: "Hanoi",
    category: "International",
    price: "38,000",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800",
    badge: "Trending",
    details:
      "Cruise through Halong Bay, street food tours, and vibrant city life.",
  },

  {
    id: 7,
    title: "Dubai City Lights",
    location: "UAE",
    category: "International",
    price: "55,000",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800",
    badge: "Luxury",
    details:
      "Burj Khalifa views, desert safari, luxury shopping, and nightlife.",
  },

  {
    id: 8,
    title: "Thailand Island Hop",
    location: "Phuket",
    category: "International",
    price: "32,000",
    image:
      "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&q=80&w=800",
    badge: "Backpacking",
    details:
      "Island tours, beach parties, snorkeling, and tropical adventures.",
  },
  // ADD THESE NEW CARDS INSIDE YOUR UPCOMING_TRIPS ARRAY

{
  id: 9,
  title: "Kashmir Paradise",
  location: "Srinagar",
  category: "India",
  price: "28,500",
  image:
    "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&q=80&w=800",
  badge: "Nature",
  details:
    "Enjoy Dal Lake, Gulmarg snow views, Shikara rides, and breathtaking valleys.",
},

{
  id: 10,
  title: "Ladakh Bike Adventure",
  location: "Leh Ladakh",
  category: "India",
  price: "35,999",
  image:
    "https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&q=80&w=800",
  badge: "Adventure",
  details:
    "Ride through high mountain passes, monasteries, lakes, and scenic Himalayan roads.",
},

{
  id: 11,
  title: "Andaman Island Escape",
  location: "Andaman",
  category: "India",
  price: "42,000",
  image:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
  badge: "Beach",
  details:
    "Crystal clear beaches, scuba diving, snorkeling, and tropical island vibes.",
},

{
  id: 12,
  title: "Manali Snow Adventure",
  location: "Manali",
  category: "India",
  price: "19,999",
  image:
    "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=800",
  badge: "Snow",
  details:
    "Snowfall, Solang Valley adventures, cafes, bonfires, and mountain stays.",
},

{
  id: 13,
  title: "Singapore City Tour",
  location: "Singapore",
  category: "International",
  price: "65,000",
  image:
    "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=800",
  badge: "Luxury",
  details:
    "Marina Bay Sands, Universal Studios, skyline views, and futuristic attractions.",
},

{
  id: 14,
  title: "Maldives Water Villas",
  location: "Maldives",
  category: "International",
  price: "95,000",
  image:
    "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&q=80&w=800",
  badge: "Premium",
  details:
    "Luxury water villas, private beaches, candlelight dinners, and ocean adventures.",
},

{
  id: 15,
  title: "Japan Cherry Blossom",
  location: "Tokyo",
  category: "International",
  price: "1,25,000",
  image:
    "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&q=80&w=800",
  badge: "Trending",
  details:
    "Experience cherry blossoms, Japanese culture, temples, and vibrant city life.",
},

{
  id: 16,
  title: "Swiss Alps Journey",
  location: "Switzerland",
  category: "International",
  price: "1,55,000",
  image:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800",
  badge: "Luxury",
  details:
    "Snowy mountains, scenic train rides, alpine villages, and breathtaking landscapes.",
},

{
  id: 17,
  title: "Kedarnath Trek",
  location: "Uttarakhand",
  category: "India",
  price: "14,500",
  image:
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=800",
  badge: "Spiritual",
  details:
    "Sacred temple trek surrounded by majestic Himalayan peaks and scenic valleys.",
},

{
  id: 18,
  title: "Goa Party Nights",
  location: "Goa",
  category: "India",
  price: "16,999",
  image:
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800",
  badge: "Party",
  details:
    "Beach clubs, nightlife, water sports, seafood, and unforgettable sunsets.",
},
];

// =========================
// FAQ
// =========================
const FAQ_DATA = [
  {
    question: "How do I book a trip?",
    answer:
      "Choose your favorite destination and click the arrow button.",
  },

  {
    question: "Are these solo traveler friendly?",
    answer:
      "Yes, most travelers join solo and make new friends during trips.",
  },
];

export default function Upcoming() {
  const [activeTab, setActiveTab] =
    useState("All Trips");

  const [openFaq, setOpenFaq] =
    useState(null);

  const [selectedTrip, setSelectedTrip] =
    useState(null);

  const filteredTrips =
    UPCOMING_TRIPS.filter((trip) =>
      activeTab === "All Trips"
        ? true
        : trip.category === activeTab
    );

  return (
    <div className="bg-gray-50 min-h-screen pb-20 overflow-x-hidden">

      {/* HERO */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-10">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="/istockphoto-1130418629-640_adpp_is.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">

          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-5">

            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>

            <p className="text-[10px] uppercase tracking-[0.35em] font-black text-cyan-300">
              Upcoming WanderOn Experiences
            </p>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tight mb-6">

            Discover Your
            <br />

            <span className="text-cyan-400 italic">
              Next Adventure
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm md:text-lg text-white/70 leading-relaxed mb-10">

            Curated expeditions, luxury escapes,
            backpacking journeys, and unforgettable
            experiences.
          </p>
        </div>
      </section>

      {/* TABS */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-30">

        <div className="bg-white rounded-3xl shadow-2xl p-3 flex flex-wrap justify-center gap-3 border border-gray-100">

          {[
            "All Trips",
            "India",
            "International",
          ].map((tab) => (
            <button
              key={tab}
              onClick={() =>
                setActiveTab(tab)
              }
              className={`px-5 py-3 rounded-2xl text-[10px] md:text-sm font-black uppercase tracking-wider transition-all ${
                activeTab === tab
                  ? "bg-cyan-500 text-white"
                  : "text-gray-500 bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* CARDS */}
      <div className="max-w-7xl mx-auto px-6 mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {filteredTrips.map((trip) => (
          <div
            key={trip.id}
            className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 flex flex-col group hover:shadow-2xl transition-all"
          >

            {/* IMAGE */}
            <div className="relative h-56 overflow-hidden">

              <img
                src={trip.image}
                alt={trip.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
                {trip.badge}
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-5 flex flex-col flex-1">

              <div className="flex items-center gap-2 text-cyan-500 mb-2">

                <MapPin className="w-4 h-4" />

                <span className="text-[10px] font-black uppercase tracking-wider">
                  {trip.location}
                </span>
              </div>

              <h3 className="text-xl font-black text-gray-900 mb-5 leading-tight">
                {trip.title}
              </h3>

              <div className="mt-auto flex items-center justify-between pt-5 border-t border-gray-100">

                <div>
                  <p className="text-gray-400 text-[8px] uppercase font-black tracking-widest">
                    Starts At
                  </p>

                  <p className="text-2xl font-black text-gray-900">
                    ₹{trip.price}
                  </p>
                </div>

                {/* BUTTON */}
                <button
                  onClick={() =>
                    setSelectedTrip(trip)
                  }
                  className="bg-gray-900 text-white h-12 w-12 rounded-2xl flex items-center justify-center hover:bg-cyan-500 transition-all active:scale-90 shadow-xl"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================================================= */}
{/* HOTELS + FOOD SECTION */}
{/* ================================================= */}

<section className="max-w-7xl mx-auto px-6 mt-24">

  {/* HEADING */}
  <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">

    {/* LEFT SIDE */}
    <div className="max-w-2xl">

      <p className="text-cyan-500 uppercase tracking-[0.3em] text-xs font-black mb-4">
        Premium Experiences
      </p>

      <h2 className="text-4xl md:text-6xl font-black text-gray-900 uppercase leading-tight">
        Luxury Hotels
        <br />
        & Tasty Foods
      </h2>
    </div>

    {/* RIGHT SIDE PARAGRAPH */}
    <p className="text-gray-500 leading-relaxed max-w-xl text-sm md:text-base">
      Experience premium stays, mountain cafés, rooftop dining,
      local street foods, luxury resorts, and unforgettable culinary
      journeys during every adventure trip.
    </p>
  </div>

  {/* HOTEL CARDS */}
  <div className="mb-20">

    <div className="flex items-center justify-between mb-8">
      <h3 className="text-3xl font-black uppercase text-gray-900">
        Best Hotels
      </h3>

      <button className="text-cyan-500 font-black uppercase text-sm tracking-widest hover:tracking-[0.25em] transition-all">
        View All
      </button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

      {[
        {
          name: "Mountain Crown Resort",
          location: "Manali",
          image:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=900",
          price: "₹6,500",
        },

        {
          name: "Ocean Breeze Villas",
          location: "Goa",
          image:
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=900",
          price: "₹8,200",
        },

        {
          name: "Royal Desert Palace",
          location: "Jaisalmer",
          image:
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=900",
          price: "₹7,900",
        },

        {
          name: "Lake View Residency",
          location: "Udaipur",
          image:
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=900",
          price: "₹5,800",
        },
      ].map((hotel, index) => (
        <div
          key={index}
          className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 group hover:shadow-2xl transition-all duration-500"
        >

          {/* IMAGE */}
          <div className="relative h-64 overflow-hidden">

            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            <div className="absolute bottom-5 left-5 text-white">

              <p className="text-[10px] uppercase tracking-[0.25em] font-black text-cyan-300">
                {hotel.location}
              </p>

              <h4 className="text-2xl font-black mt-2">
                {hotel.name}
              </h4>
            </div>
          </div>

          {/* CONTENT */}
          <div className="p-5 flex items-center justify-between">

            <div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">
                Per Night
              </p>

              <h5 className="text-2xl font-black text-gray-900">
                {hotel.price}
              </h5>
            </div>

            <button className="bg-gray-900 hover:bg-cyan-500 text-white h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-300 active:scale-90">
              →
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* FOOD CARDS */}
  <div>

    <div className="flex items-center justify-between mb-8">
      <h3 className="text-3xl font-black uppercase text-gray-900">
        Famous Foods
      </h3>

      <button className="text-cyan-500 font-black uppercase text-sm tracking-widest hover:tracking-[0.25em] transition-all">
        Explore More
      </button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

      {[
        {
          name: "Rajasthani Thali",
          location: "Jaipur",
          image:
            "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=900",
          price: "₹499",
        },

        {
          name: "Goan Seafood",
          location: "Goa",
          image:
            "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&q=80&w=900",
          price: "₹799",
        },

        {
          name: "Mountain Café Breakfast",
          location: "Kasol",
          image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=900",
          price: "₹350",
        },

        {
          name: "Kerala Traditional Meal",
          location: "Kerala",
          image:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=900",
          price: "₹599",
        },
      ].map((food, index) => (
        <div
          key={index}
          className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 group hover:shadow-2xl transition-all duration-500"
        >

          {/* IMAGE */}
          <div className="relative h-64 overflow-hidden">

            <img
              src={food.image}
              alt={food.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            <div className="absolute bottom-5 left-5 text-white">

              <p className="text-[10px] uppercase tracking-[0.25em] font-black text-cyan-300">
                {food.location}
              </p>

              <h4 className="text-2xl font-black mt-2">
                {food.name}
              </h4>
            </div>
          </div>

          {/* CONTENT */}
          <div className="p-5 flex items-center justify-between">

            <div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">
                Starting From
              </p>

              <h5 className="text-2xl font-black text-gray-900">
                {food.price}
              </h5>
            </div>

            <button className="bg-gray-900 hover:bg-cyan-500 text-white h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-300 active:scale-90">
              →
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* FAQ */}
      <div className="max-w-2xl mx-auto px-6 mt-28">

        <h2 className="text-center text-2xl md:text-4xl font-black text-gray-900 uppercase mb-10">
          FAQ
        </h2>

        <div className="space-y-4">

          {FAQ_DATA.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm"
            >

              <button
                onClick={() =>
                  setOpenFaq(
                    openFaq === index
                      ? null
                      : index
                  )
                }
                className="w-full flex items-center justify-between p-6 text-left"
              >

                <span className="font-black text-sm md:text-base text-gray-800 pr-4">
                  {faq.question}
                </span>

                {openFaq === index ? (
                  <Minus className="w-5 h-5 text-cyan-500" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {openFaq === index && (
                <div className="px-6 pb-6 text-sm text-gray-500 border-t border-gray-50 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* POPUP */}
      {selectedTrip && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

          {/* SMALL MODAL */}
          <div className="relative bg-white rounded-[2rem] w-full max-w-md overflow-hidden shadow-2xl animate-[popup_0.3s_ease]">

            {/* CLOSE */}
            <button
              onClick={() =>
                setSelectedTrip(null)
              }
              className="absolute top-3 right-3 z-20 bg-white/90 hover:bg-red-500 hover:text-white text-slate-700 p-2 rounded-full transition-all duration-300"
            >
              <X size={18} />
            </button>

            {/* IMAGE */}
            <div className="relative h-40 overflow-hidden">

              <img
                src={selectedTrip.image}
                alt={selectedTrip.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

              <div className="absolute bottom-4 left-4 text-white">

                <span className="bg-cyan-500 text-[9px] px-3 py-1 rounded-full uppercase font-black">
                  {selectedTrip.badge}
                </span>

                <h2 className="text-xl font-black mt-2">
                  {selectedTrip.title}
                </h2>
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-5">

              <div className="flex items-center justify-between mb-3">

                <h3 className="text-2xl font-black text-slate-900">
                  Book Trip
                </h3>

                <span className="text-cyan-500 text-xl font-black">
                  ₹{selectedTrip.price}
                </span>
              </div>

              <p className="text-slate-500 text-xs leading-relaxed mb-4">
                {selectedTrip.details}
              </p>

              {/* FORM */}
              <div className="space-y-3">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />

                <textarea
                  rows="3"
                  placeholder="Message"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 resize-none"
                ></textarea>
              </div>

              {/* SUBMIT */}
              <button className="mt-5 w-full bg-slate-900 hover:bg-cyan-500 text-white py-3 rounded-xl font-black uppercase tracking-wider text-xs transition-all duration-300">
                Submit Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}