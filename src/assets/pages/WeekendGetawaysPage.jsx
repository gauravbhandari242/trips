import React, { useState, useRef } from "react";
import toast from "react-hot-toast";
import {
  X,
  ShieldCheck,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";

const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const WeekendGetawaysPage = () => {

  const [activeFilter, setActiveFilter] = useState("All Getaways");
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const isSubmitting = useRef(false);

  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: "",
    message: "",
  });

  const handleChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting.current) return;

    if (!bookingData.fullName || !bookingData.email || !bookingData.phone || !bookingData.travelDate) {
      toast.error("Please fill all required fields");
      return;
    }

    isSubmitting.current = true;
    setLoading(true);

    try {
      const response = await fetch(`${_API}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: bookingData.fullName,
          email: bookingData.email,
          phone: bookingData.phone,
          travelDate: bookingData.travelDate,
          message: bookingData.travelers
            ? `Travelers: ${bookingData.travelers}${bookingData.message ? '. ' + bookingData.message : ''}`
            : bookingData.message,
          tripName: selectedTrip.name,
          tripPrice: selectedTrip.price.replace('₹', '').trim(),
          tripLocation: selectedTrip.category,
        }),
      });

      let data = {};
      try { data = await response.json(); } catch (_) {}

      if (response.ok) {
        toast.success("🎉 Booking Submitted Successfully! We'll contact you soon.");
        setBookingData({ fullName: "", email: "", phone: "", travelDate: "", travelers: "", message: "" });
        setShowBookingForm(false);
        setSelectedTrip(null);
      } else {
        toast.error(data.message || "Booking failed. Please try again.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Server error. Please try again.");
    } finally {
      isSubmitting.current = false;
      setLoading(false);
    }
  };

  // FAQ ARRAY
  const faqs = [
    {
      q: "What is included in the package?",
      a: "Stay, meals, sightseeing, travel assistance, and selected activities are included in most packages.",
    },
    {
      q: "Are trips safe for solo travelers?",
      a: "Yes, all trips are verified with experienced guides and secure accommodations.",
    },
    {
      q: "Can I customize my itinerary?",
      a: "Absolutely! You can personalize stays, activities, and transport options.",
    },
    {
      q: "Do you provide refunds?",
      a: "Refunds depend on the cancellation policy and trip type.",
    },
  ];

  // DESTINATIONS ARRAY
  const destinations = [
    {
      id: 1,
      name: "Rishikesh Adventure",
      duration: "2 Days / 1 Night",
      price: "₹4,500",
      img: "https://images.unsplash.com/photo-1590050873855-90176887560a?auto=format&fit=crop&q=80&w=600",
      category: "Nature Escapes",
      tag: "Best Seller",
      description:
        "River rafting, cliff jumping, and Ganga Aarti.",
      details:
        "Enjoy rafting, riverside camping, bonfire nights, yoga vibes, and the magical evening Ganga Aarti by the Ganges.",
    },

    {
      id: 2,
      name: "Heritage Jaipur",
      duration: "3 Days / 2 Nights",
      price: "₹6,800",
      img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=600",
      category: "City Breaks",
      tag: "Cultural",
      description:
        "Explore the Pink City's palaces and vibrant local markets.",
      details:
        "Visit Amber Fort, Hawa Mahal, City Palace, and enjoy authentic Rajasthani food with colorful shopping streets.",
    },

    {
      id: 3,
      name: "Coorg Coffee Trails",
      duration: "2 Days / 1 Night",
      price: "₹5,200",
      img: "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&q=80&w=600",
      category: "Nature Escapes",
      tag: "Relaxing",
      description:
        "Wander through lush plantations and misty hills.",
      details:
        "Relax in peaceful coffee estates, explore waterfalls, enjoy local cuisine, and breathe fresh mountain air.",
    },

    {
      id: 4,
      name: "Mumbai Nightlife",
      duration: "2 Days / 1 Night",
      price: "₹7,500",
      img: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&q=80&w=600",
      category: "City Breaks",
      tag: "Modern",
      description:
        "Experience the city that never sleeps with premium dining.",
      details:
        "Enjoy rooftop lounges, Marine Drive evenings, luxury dining, clubs, and Mumbai’s vibrant nightlife culture.",
    },

    // ADD THESE NEW CARDS inside your destinations array

{
  id: 5,
  name: "Goa Beach Escape",
  duration: "3 Days / 2 Nights",
  price: "₹8,200",
  img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600",
  category: "City Breaks",
  tag: "Beach",
  description:
    "Beach parties, sunsets, and tropical vibes.",
  details:
    "Enjoy beachside resorts, water sports, nightlife, seafood, and beautiful sunsets in Goa.",
},

{
  id: 6,
  name: "Manali Snow Trip",
  duration: "4 Days / 3 Nights",
  price: "₹9,500",
  img: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&q=80&w=600",
  category: "Nature Escapes",
  tag: "Adventure",
  description:
    "Snow mountains and thrilling adventures.",
  details:
    "Explore Solang Valley, snowfall views, cafés, adventure sports, and cozy mountain stays.",
},

{
  id: 7,
  name: "Udaipur Royal Stay",
  duration: "2 Days / 1 Night",
  price: "₹6,300",
  img: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09d?auto=format&fit=crop&q=80&w=600",
  category: "City Breaks",
  tag: "Luxury",
  description:
    "Palaces, lakes, and royal experiences.",
  details:
    "Enjoy luxurious stays, lake views, boat rides, and heritage palace experiences.",
},

{
  id: 8,
  name: "Kasol Backpacking",
  duration: "3 Days / 2 Nights",
  price: "₹5,100",
  img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600",
  category: "Nature Escapes",
  tag: "Camping",
  description:
    "Peaceful mountains and riverside camps.",
  details:
    "Experience scenic Himalayan valleys, cafes, bonfires, camping, and trekking adventures.",
},

{
  id: 9,
  name: "Leh Ladakh Ride",
  duration: "6 Days / 5 Nights",
  price: "₹15,500",
  img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=600",
  category: "Nature Escapes",
  tag: "Bike Trip",
  description:
    "Epic Himalayan road trip experience.",
  details:
    "Ride through Khardung La, Pangong Lake, monasteries, and breathtaking mountain roads.",
},

{
  id: 10,
  name: "Kerala Backwaters",
  duration: "4 Days / 3 Nights",
  price: "₹11,000",
  img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=600",
  category: "Nature Escapes",
  tag: "Relax",
  description:
    "Luxury houseboats and peaceful lagoons.",
  details:
    "Enjoy Alleppey houseboats, coconut lagoons, Kathakali shows, and authentic Kerala cuisine.",
},

{
  id: 11,
  name: "Shimla Escape",
  duration: "3 Days / 2 Nights",
  price: "₹7,200",
  img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=600",
  category: "Nature Escapes",
  tag: "Hill Station",
  description:
    "Colonial charm and snowy mountains.",
  details:
    "Visit Mall Road, Kufri, toy train rides, cafés, and scenic mountain viewpoints.",
},

{
  id: 12,
  name: "Delhi Food Tour",
  duration: "2 Days / 1 Night",
  price: "₹4,900",
  img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600",
  category: "City Breaks",
  tag: "Foodie",
  description:
    "Street food and heritage exploration.",
  details:
    "Taste Chandni Chowk delicacies, Mughlai cuisine, cafes, and explore Old Delhi heritage.",
},

{
  id: 13,
  name: "Andaman Island Tour",
  duration: "5 Days / 4 Nights",
  price: "₹18,500",
  img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600",
  category: "Nature Escapes",
  tag: "Island",
  description:
    "Crystal clear beaches and scuba diving.",
  details:
    "Enjoy Havelock Island, scuba diving, snorkeling, beach resorts, and tropical sunsets.",
},

{
  id: 14,
  name: "Jaisalmer Desert Camp",
  duration: "2 Days / 1 Night",
  price: "₹6,900",
  img: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&q=80&w=600",
  category: "City Breaks",
  tag: "Desert",
  description:
    "Camel safari and desert camping.",
  details:
    "Experience golden dunes, folk dance nights, jeep safari, and luxury desert camps.",
},

{
  id: 15,
  name: "Darjeeling Tea Trails",
  duration: "3 Days / 2 Nights",
  price: "₹8,400",
  img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600",
  category: "Nature Escapes",
  tag: "Tea Estate",
  description:
    "Tea gardens and mountain views.",
  details:
    "Explore tea estates, Tiger Hill sunrise, toy train rides, and Himalayan cafés.",
},
  ];

  const filteredDestinations =
    activeFilter === "All Getaways"
      ? destinations
      : destinations.filter(
          (item) =>
            item.category === activeFilter
        );

  return (
    <div className="bg-white min-h-screen overflow-hidden">

      {/* HERO */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="/120679-721759754_medium.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center px-4">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-xs font-bold mb-2">
            Explore India
          </p>
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase leading-none">
            Weekend
            <span className="block text-cyan-400 mt-1">
              Getaways
            </span>
          </h1>
        </div>
      </section>

      {/* FILTER */}
      <section className="max-w-3xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-full p-3 shadow-xl flex flex-wrap justify-center gap-2">
          {["All Getaways", "Nature Escapes", "City Breaks"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full text-xs md:text-sm font-black transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-slate-900 text-white shadow-lg"
                  : "bg-slate-100 text-slate-600 hover:bg-cyan-50 hover:text-cyan-600"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* CARDS */}
      <main className="max-w-7xl mx-auto px-4 mt-16 pb-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {filteredDestinations.map((item) => (

            <div
              key={item.id}
              className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >

              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden">

                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                <div className="absolute top-4 left-4">

                  <span className="bg-cyan-500 text-white text-[10px] font-black px-4 py-2 rounded-full uppercase">
                    {item.tag}
                  </span>

                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <div className="flex justify-between items-start">

                  <h3 className="text-xl font-black text-slate-800">
                    {item.name}
                  </h3>

                  <span className="text-cyan-500 font-black">
                    {item.price}
                  </span>
                </div>

                <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 font-bold mt-2">
                  {item.duration}
                </p>

                <p className="text-slate-500 text-sm mt-4 leading-relaxed">
                  {item.description}
                </p>

                {/* BUTTON */}
                <button
                  onClick={() =>
                    setSelectedTrip(item)
                  }
                  className="mt-6 w-full bg-slate-900 hover:bg-cyan-500 text-white py-4 rounded-2xl font-black uppercase tracking-wider text-xs transition-all duration-300"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* BRAND STORY */}
      <section className="bg-slate-50 py-24">

        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&q=80&w=800"
              className="rounded-[3rem] shadow-2xl"
              alt="Travelers"
            />

          </div>

          <div>

            <span className="text-cyan-500 font-black uppercase tracking-widest text-xs">
              Our Story
            </span>

            <h2 className="text-5xl font-black uppercase text-slate-900 mt-4 leading-tight">

              We Build
              <br />

              <span className="text-cyan-500">
                Core Memories
              </span>

            </h2>

            <p className="text-slate-500 mt-6 leading-relaxed">

              We curate unforgettable trips balancing
              adventure, comfort, and modern travel
              experiences.

            </p>

            <div className="mt-10 space-y-4">

              {[
                "Expert Guided Tours",
                "Sustainable Travel",
                "Luxury Stays",
              ].map((item, i) => (

                <div
                  key={i}
                  className="flex items-center gap-4"
                >

                  <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">

                    <ShieldCheck
                      size={14}
                      className="text-white"
                    />

                  </div>

                  <span className="font-bold text-slate-800 text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 max-w-3xl mx-auto px-4">

        <h2 className="text-4xl font-black uppercase text-center mb-12">

          Trip

          <span className="text-cyan-500">
            {" "}
            FAQs
          </span>

        </h2>

        <div className="space-y-4">

          {faqs.map((faq, i) => (

            <div
              key={i}
              className="border-b border-slate-100"
            >

              <button
                onClick={() =>
                  setOpenFaq(
                    openFaq === i ? null : i
                  )
                }
                className="w-full py-6 flex justify-between items-center text-left"
              >

                <span className="font-black uppercase text-sm text-slate-800 tracking-wide">
                  {faq.q}
                </span>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    openFaq === i
                      ? "rotate-180 text-cyan-500"
                      : "text-slate-300"
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openFaq === i
                    ? "max-h-40 pb-6"
                    : "max-h-0"
                }`}
              >

                <p className="text-slate-500 text-sm leading-relaxed">
                  {faq.a}
                </p>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selectedTrip && !showBookingForm && (

        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">

          <div className="relative bg-white rounded-[2rem] w-full max-w-xl overflow-hidden shadow-2xl">

            {/* CLOSE */}
            <button
              onClick={() =>
                setSelectedTrip(null)
              }
              className="absolute top-4 right-4 z-20 bg-white/90 hover:bg-red-500 hover:text-white text-slate-700 p-2 rounded-full transition-all duration-300"
            >

              <X size={20} />

            </button>

            {/* IMAGE */}
            <div className="relative h-[220px] overflow-hidden">

              <img
                src={selectedTrip.img}
                alt={selectedTrip.name}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

              <div className="absolute bottom-5 left-5 text-white">

                <span className="bg-cyan-500 text-[10px] px-3 py-1 rounded-full uppercase font-black">

                  {selectedTrip.tag}

                </span>

                <h2 className="text-2xl font-black mt-3">
                  {selectedTrip.name}
                </h2>
              </div>
            </div>

            {/* DETAILS */}
            <div className="p-6">

              <div className="flex justify-between items-center mb-4">

                <h3 className="text-2xl font-black text-slate-900">
                  Trip Details
                </h3>

                <span className="text-cyan-500 text-2xl font-black">
                  {selectedTrip.price}
                </span>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedTrip.details}
              </p>

              {/* BOOK BUTTON */}
              <button
                onClick={() =>
                  setShowBookingForm(true)
                }
                className="mt-6 w-full bg-slate-900 hover:bg-cyan-500 text-white py-4 rounded-2xl font-black uppercase tracking-wider text-sm transition-all duration-300"
              >

                Book This Trip

              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================= */}
{/* BOOKING FORM POPUP MODAL */}
{/* ================================================= */}

{showBookingForm && selectedTrip && (

  <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3">

    {/* MODAL BOX */}
    <div className="bg-white w-full max-w-4xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">

      {/* HEADER */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">

        <div className="flex items-center gap-3">

          <button
            onClick={() => setShowBookingForm(false)}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-cyan-500 hover:text-white flex items-center justify-center transition"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h2 className="text-base sm:text-xl font-black text-slate-900">
              Book Your Trip
            </h2>
            <p className="text-xs text-slate-500">
              Complete your details
            </p>
          </div>

        </div>

        <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full bg-cyan-50 text-cyan-600">
          {selectedTrip.tag}
        </span>

      </div>

      {/* BODY */}
      <div className="grid grid-cols-1 md:grid-cols-2 overflow-y-auto">

        {/* LEFT SIDE */}
        <div className="p-4 sm:p-6 bg-slate-50">

          <img
            src={selectedTrip.img}
            alt={selectedTrip.name}
            className="w-full h-48 sm:h-64 object-cover rounded-xl sm:rounded-2xl"
          />

          <h1 className="text-xl sm:text-3xl font-black mt-4 text-slate-900">
            {selectedTrip.name}
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 mt-2 uppercase tracking-widest">
            {selectedTrip.duration}
          </p>

          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            {selectedTrip.details}
          </p>

          <div className="text-2xl sm:text-3xl font-black text-cyan-500 mt-4">
            {selectedTrip.price}
          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-4 sm:p-6">

          <form onSubmit={handleBookingSubmit} className="grid gap-3 sm:gap-4">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              required
              value={bookingData.fullName}
              onChange={handleChange}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              value={bookingData.email}
              onChange={handleChange}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              value={bookingData.phone}
              onChange={handleChange}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500"
            />

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Departure Date</label>
              <input
                type="date"
                name="travelDate"
                required
                value={bookingData.travelDate}
                onChange={handleChange}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500"
              />
            </div>

            <select
              name="travelers"
              value={bookingData.travelers}
              onChange={handleChange}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500"
            >
              <option value="">Number of Travelers</option>
              <option value="1 Traveler">1 Traveler</option>
              <option value="2 Travelers">2 Travelers</option>
              <option value="3 Travelers">3 Travelers</option>
              <option value="4+ Travelers">4+ Travelers</option>
            </select>

            <textarea
              rows="3"
              name="message"
              placeholder="Special Requirements..."
              value={bookingData.message}
              onChange={handleChange}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-cyan-500 text-white py-3 rounded-xl font-black uppercase text-xs sm:text-sm transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Confirm Booking"}
            </button>

          </form>

        </div>

      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default WeekendGetawaysPage;