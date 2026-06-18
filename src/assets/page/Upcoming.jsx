import React, { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import {
  MapPin,
  ArrowRight,
  Plus,
  Minus,
  X,
  ArrowLeft,
} from "lucide-react";

const _API = import.meta.env.VITE_API_URL || "http://localhost:5000";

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
  const [activeTab, setActiveTab] = useState("All Trips");
  const [openFaq, setOpenFaq] = useState(null);
  
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showBookingPage, setShowBookingPage] = useState(false);
  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    message: "",
  });
  const isSubmitting = useRef(false);
  const [dynamicTrips, setDynamicTrips] = useState([]);

  useEffect(() => {
    const fetchDynamicTrips = async () => {
      try {
        const res = await fetch(`${_API}/api/trips`);
        const data = await res.json();
        if (data.success && data.data) {
          const filtered = data.data.filter(trip => trip.category === 'Upcoming');
          setDynamicTrips(filtered);
        }
      } catch (err) {
        console.error("Failed to load upcoming trips from backend:", err);
      }
    };
    fetchDynamicTrips();
  }, []);

  useEffect(() => {
    if (showBookingPage) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [showBookingPage]);

  const handleChange = (e) => setBookingData({ ...bookingData, [e.target.name]: e.target.value });

  const handleBooking = async (e) => {
    e.preventDefault();
    if (isSubmitting.current) return;
    if (!bookingData.fullName || !bookingData.email || !bookingData.phone || !bookingData.travelDate) {
      toast.error("Please fill all required fields");
      return;
    }
    isSubmitting.current = true;
    try {
      const response = await fetch(`${_API}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...bookingData,
          tripName: selectedTrip?.title || selectedTrip?.name,
          tripPrice: selectedTrip?.price,
          tripLocation: selectedTrip?.location,
        }),
      });
      let data = {};
      try { data = await response.json(); } catch (err) {}
      if (response.ok) {
        toast.success("Booking Submitted Successfully!");
        setBookingData({ fullName: "", email: "", phone: "", travelDate: "", message: "" });
        setShowBookingPage(false);
        setSelectedTrip(null);
      } else {
        toast.error(data.message || "Booking Failed");
      }
    } catch (error) {
      toast.error("Server Error");
    } finally {
      isSubmitting.current = false;
    }
  };

  const mappedDynamicTrips = dynamicTrips.map(trip => ({
    id: trip._id,
    title: trip.title,
    location: trip.location,
    category: trip.location.toLowerCase().includes("india") || ["himachal", "shillong", "jaisalmer", "alleppey", "srinagar", "leh ladakh", "andaman", "manali", "uttarakhand", "goa", "sikkim", "rajasthan", "kerala", "spiti", "meghalaya", "kashmir"].some(l => trip.location.toLowerCase().includes(l)) ? "India" : "International",
    price: trip.price ? Number(trip.price).toLocaleString('en-IN') : "0",
    image: trip.image || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800",
    badge: "Expedition",
    details: trip.description || "Exciting upcoming wanderon journey."
  }));

  const allTrips = mappedDynamicTrips.length > 0 ? mappedDynamicTrips : UPCOMING_TRIPS;

  const filteredTrips =
    allTrips.filter((trip) =>
      activeTab === "All Trips"
        ? true
        : trip.category === activeTab
    );

  return (
    <div className="bg-gray-50 min-h-screen pb-20 overflow-x-hidden">

      {/* HERO SECTION */}
<section className="relative h-[40vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-black">
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/istockphoto-1130418629-640_adpp_is.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-black/60"></div>

  <div className="relative z-10 text-center text-white px-4 md:px-6 max-w-4xl mx-auto">
    {/* Badge */}
    <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-6 md:py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-4 ">
      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
      <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.35em] font-black text-cyan-300">
        Upcoming WanderOn Experiences
      </p>
    </div>

    {/* Heading - Responsive scaling */}
    <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-6xl font-black uppercase leading-[0.9] tracking-tight mb-4 md:mb-6">
      Discover Your
      <br />
      <span className="text-cyan-400 italic">Next Adventure</span>
    </h1>

    {/* Subtitle */}
    <p className="px-2 text-xs sm:text-sm md:text-lg text-white/70 leading-relaxed max-w-xl mx-auto">
      Curated expeditions, luxury escapes, backpacking journeys, and unforgettable experiences.
    </p>
  </div>
</section>

{/* TABS SECTION */}
<div className="max-w-7xl mx-auto px-4 -mt-8 md:-mt-10 relative z-30">
  <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl p-2 md:p-3 flex flex-row justify-center gap-1 md:gap-3 border border-gray-100 max-w-2xl mx-auto">
    {["All Trips", "India", "International"].map((tab) => (
      <button
        key={tab}
        onClick={() => setActiveTab(tab)}
        className={`flex-1 md:flex-none px-3 py-3 md:px-6 md:py-3 rounded-xl md:rounded-2xl text-[10px] sm:text-xs md:text-sm font-black uppercase tracking-wider transition-all duration-300 ${
          activeTab === tab
            ? "bg-cyan-500 text-white shadow-lg"
            : "text-gray-500 hover:bg-gray-100"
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
                  onClick={() => {
                    setSelectedTrip(trip);
                    setShowBookingPage(true);
                  }}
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
                  {selectedTrip.location}
                </span>
              </div>

              {/* BODY */}
              <div className="p-5 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* LEFT */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="h-28 sm:h-40 rounded-xl overflow-hidden shadow-sm">
                      <img
                        src={selectedTrip.image || selectedTrip.img}
                        alt={selectedTrip.title}
                        className="w-full h-full object-cover animate-fade-in"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1591267990532-e5bdb659ef71?q=80&w=600'; }}
                      />
                    </div>
                    <div className="mt-3">
                      <h1 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">{selectedTrip.title}</h1>
                      <p className="text-[9px] uppercase tracking-[2px] text-cyan-500 font-black mt-1">{selectedTrip.badge || selectedTrip.duration || "Popular"}</p>
                      <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">{selectedTrip.details || `Book this amazing trip to ${selectedTrip.location}.`}</p>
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
}