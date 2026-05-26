import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Globe2,
  Trophy,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Star,
  Clock3,
  ShieldCheck,
  Headphones,
  MapPinned,
  CalendarDays,
  BadgeCheck,
} from "lucide-react";

const CorporateToursPage = () => {
  // =========================
  // STATES
  // =========================
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    destination: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    message: "",
    type: "",
  });

  // =========================
  // AUTO HIDE SUCCESS
  // =========================
  useEffect(() => {
    if (status.message && status.type === "success") {
      const timer = setTimeout(() => {
        setStatus({ ...status, message: "" });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [status.message, status.type]);

  // =========================
  // DATA
  // =========================
  const destinations = [
    {
      id: 1,
      name: "Spiti Valley",
      img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&q=80&w=1200",
      tag: "Adventure",
    },
    {
      id: 2,
      name: "Kashmir",
      img: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&q=80&w=800",
      tag: "Nature",
    },
    {
      id: 3,
      name: "Leh Ladakh",
      img: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&q=80&w=800",
      tag: "Expedition",
    },
    {
      id: 4,
      name: "Goa Retreat",
      img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop",
      tag: "Luxury",
    },
  ];

  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Outings",
      desc: "Build stronger connections with curated team experiences.",
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Corporate Retreats",
      desc: "Premium retreats designed for leadership and productivity.",
    },
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "International Tours",
      desc: "Global corporate trips with complete logistics support.",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Incentive Programs",
      desc: "Reward your top-performing teams with unforgettable journeys.",
    },
  ];

  const features = [
    {
      icon: <ShieldCheck className="w-7 h-7" />,
      title: "Trusted Management",
      desc: "Professional handling with complete transparency.",
    },
    {
      icon: <Clock3 className="w-7 h-7" />,
      title: "24/7 Assistance",
      desc: "Always available support during every trip.",
    },
    {
      icon: <Headphones className="w-7 h-7" />,
      title: "Dedicated Manager",
      desc: "One point contact for all corporate requirements.",
    },
    {
      icon: <MapPinned className="w-7 h-7" />,
      title: "Custom Itinerary",
      desc: "Trips tailored exactly for your company goals.",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      desc: "Understand your team requirements and goals.",
    },
    {
      step: "02",
      title: "Planning",
      desc: "Create personalized itinerary and experiences.",
    },
    {
      step: "03",
      title: "Execution",
      desc: "Seamless trip management and coordination.",
    },
    {
      step: "04",
      title: "Memories",
      desc: "Deliver unforgettable corporate experiences.",
    },
  ];

  const testimonials = [
    {
      name: "Paytm Team",
      review:
        "One of the best corporate travel experiences we’ve had. Everything was perfectly managed.",
    },
    {
      name: "TVS Motors",
      review:
        "Amazing coordination, luxury stays, and seamless execution throughout the trip.",
    },
    {
      name: "Concentrix",
      review:
        "Professional service with premium experiences. Highly recommended for corporate retreats.",
    },
  ];

  const stats = [
    { number: "500+", label: "Corporate Trips" },
    { number: "120+", label: "Brands Served" },
    { number: "35+", label: "Destinations" },
    { number: "24/7", label: "Support" },
  ];

  // =========================
  // FORM HANDLERS
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({
      loading: true,
      message: "",
      type: "",
    });

    try {
      setTimeout(() => {
        setStatus({
          loading: false,
          message: "Enquiry Sent Successfully!",
          type: "success",
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          destination: "",
        });
      }, 1200);
    } catch (error) {
      setStatus({
        loading: false,
        message: "Error! Try again.",
        type: "error",
      });
    }
  };

  // =========================
  // SCROLL TO FORM ACTION
  // =========================
  const scrollToForm = () => {
    const target = document.getElementById("enquiry-form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans overflow-x-hidden">
      
      {/* ================================================= */}
      {/* HERO SECTION - UNIFORM 40VH LAPTOP & MOBILE LOOK   */}
      {/* ================================================= */}
      <section className="relative h-[40vh] min-h-[380px] lg:min-h-[370px] overflow-hidden flex items-center justify-center text-center py-4">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/220296_medium.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-black/30 to-transparent"></div>

        <div className="relative z-10 px-6 max-w-5xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.35em] mb-3 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              Corporate Excellence
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-5xl font-black leading-[1] uppercase tracking-tighter text-white mb-3">
              Elevate Your
              <br />
              <span className="text-blue-400 italic">Corporate Culture</span>
            </h1>

            <p className="text-xs sm:text-sm lg:text-sm text-white/70 max-w-xl mx-auto leading-relaxed mb-5">
              Professional journeys crafted to inspire innovation, strengthen
              teams, and create unforgettable corporate memories.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto sm:max-w-none">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToForm}
                className="w-full sm:w-auto bg-yellow-400 hover:bg-white text-slate-900 px-7 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-2xl transition-all"
              >
                Plan Corporate Trip
              </motion.button>

              <button className="w-full sm:w-auto border border-white/30 text-white px-7 py-3 rounded-xl text-xs font-bold backdrop-blur-md hover:bg-white/10 transition-all">
                Explore Destinations
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="-mt-8 relative z-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-5 rounded-2xl shadow-xl border border-slate-100 text-center"
            >
              <h3 className="text-2xl lg:text-3xl font-black text-blue-600 mb-1">
                {item.number}
              </h3>
              <p className="text-slate-500 text-[10px] lg:text-[11px] uppercase tracking-widest font-bold">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="max-w-7xl mx-auto py-20 px-4 md:px-6">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-2">
              Explore
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase italic tracking-tight">
              Top Destinations
            </h2>
          </div>

          <button className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-700 hover:text-blue-600 transition-all">
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <motion.div
              whileHover={{ y: -6 }}
              key={dest.id}
              className="group relative rounded-[2rem] overflow-hidden shadow-xl h-[380px] lg:h-[35vh] lg:min-h-[360px]"
            >
              <img
                src={dest.img}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-blue-400 font-bold text-[9px] uppercase tracking-[0.3em] mb-1.5">
                  {dest.tag}
                </p>
                <h3 className="text-2xl font-black uppercase italic">
                  {dest.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-3">
              What We Do
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tight">
              Corporate Travel Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                whileHover={{ y: -8 }}
                key={i}
                className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 hover:shadow-2xl transition-all flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-6 shrink-0">
                  {service.icon}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-xs">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-4 md:px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase text-blue-400 font-bold tracking-[0.3em] text-xs mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase">
              Premium Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[2rem] p-6 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center mb-5 shrink-0">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black mb-2">{item.title}</h3>
                <p className="text-white/70 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-20 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-3">
              How It Works
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase">
              Our Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="relative bg-slate-50 rounded-[2rem] p-6 border border-slate-100"
              >
                <div className="text-5xl font-black text-blue-100 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-4 md:px-6 bg-slate-950 text-white animate-fade-in">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase text-blue-400 font-bold tracking-[0.3em] text-xs mb-3">
              Why Us
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6">
              Premium Corporate
              <br />
              Experiences
            </h2>

            <div className="space-y-4">
              {[
                "Dedicated Travel Managers",
                "Luxury Stays & Transport",
                "End-to-End Event Planning",
                "24/7 Corporate Assistance",
                "Custom Packages For Teams",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                  <p className="font-semibold text-sm text-white/80">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop"
              alt="Corporate"
              className="rounded-[2rem] shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white text-slate-900 p-5 rounded-[1.5rem] shadow-2xl max-w-xs hidden sm:block">
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 text-yellow-500 fill-current"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                “One of the most professional corporate travel companies we have
                worked with.”
              </p>
              <h4 className="font-black text-xs mt-3">Paytm Team</h4>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="py-16 px-4 md:px-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <BadgeCheck className="w-10 h-10 mx-auto mb-4" />
            <h3 className="text-4xl font-black mb-1">15+</h3>
            <p className="uppercase tracking-[0.3em] text-xs opacity-90">
              Years Experience
            </p>
          </div>
          <div>
            <CalendarDays className="w-10 h-10 mx-auto mb-4" />
            <h3 className="text-4xl font-black mb-1">800+</h3>
            <p className="uppercase tracking-[0.3em] text-xs opacity-90">
              Successful Events
            </p>
          </div>
          <div>
            <Users className="w-10 h-10 mx-auto mb-4" />
            <h3 className="text-4xl font-black mb-1">50K+</h3>
            <p className="uppercase tracking-[0.3em] text-xs opacity-90">
              Happy Travelers
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-3">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase">
              What Brands Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, i) => (
              <motion.div
                whileHover={{ y: -6 }}
                key={i}
                className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-yellow-500 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed mb-6">
                    {item.review}
                  </p>
                </div>
                <h3 className="font-black text-lg text-slate-900">
                  {item.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="enquiry-form" className="py-20 px-4 md:px-6 bg-slate-50 scroll-mt-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6 lg:pt-6">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs">
              Let's Connect
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-900 leading-none">
              Plan Your
              <br />
              Next Corporate
              <br />
              Journey
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-lg">
              Whether it’s a leadership retreat, team outing, conference, or
              international incentive tour — we handle everything with
              perfection.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full p-3.5 rounded-xl text-sm border border-slate-200 outline-none focus:border-blue-600 bg-slate-50/50"
              />

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full p-3.5 rounded-xl text-sm border border-slate-200 outline-none focus:border-blue-600 bg-slate-50/50"
              />

              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full p-3.5 rounded-xl text-sm border border-slate-200 outline-none focus:border-blue-600 bg-slate-50/50"
              />

              <input
                type="text"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full p-3.5 rounded-xl text-sm border border-slate-200 outline-none focus:border-blue-600 bg-slate-50/50"
              />

              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Preferred Destination"
                className="w-full p-3.5 rounded-xl text-sm border border-slate-200 outline-none focus:border-blue-600 bg-slate-50/50"
              />

              <button
                type="submit"
                disabled={status.loading}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-md active:scale-[0.98]"
              >
                {status.loading ? "Sending..." : "Send Enquiry"}
              </button>

              {status.message && (
                <div
                  className={`text-center font-bold text-xs ${
                    status.type === "success"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CorporateToursPage;