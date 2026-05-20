import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Plane,
  Building2,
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
      img: "/Leh-Ladakh.avif",
      tag: "Nature",
    },
    {
      id: 3,
      name: "Leh Ladakh",
      img: "/pexels-vivek-singh-987223-18253829.jpg",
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

  return (
    <div className="bg-slate-50 min-h-screen font-sans overflow-x-hidden">
      {/* HERO SECTION */}

      <section className="relative h-[90vh] overflow-hidden flex items-center justify-center text-center">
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

        <div className="relative z-10 px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-[10px] md:text-xs font-bold uppercase tracking-[0.35em] mb-6 backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
              Corporate Excellence
            </span>

            <h1 className="text-5xl md:text-8xl font-black leading-none uppercase tracking-tighter text-white mb-8">
              Elevate Your
              <br />
              <span className="text-blue-400 italic">
                Corporate Culture
              </span>
            </h1>

            <p className="text-sm md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-10">
              Professional journeys crafted to inspire innovation,
              strengthen teams, and create unforgettable corporate memories.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-400 hover:bg-white text-slate-900 px-10 py-4 rounded-2xl font-black uppercase tracking-widest shadow-2xl transition-all"
              >
                Plan Corporate Trip
              </motion.button>

              <button className="border border-white/30 text-white px-10 py-4 rounded-2xl font-bold backdrop-blur-md hover:bg-white/10 transition-all">
                Explore Destinations
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}

      <section className="-mt-12 relative z-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-[2rem] shadow-xl border border-slate-100 text-center"
            >
              <h3 className="text-3xl md:text-4xl font-black text-blue-600 mb-2">
                {item.number}
              </h3>

              <p className="text-slate-500 text-xs md:text-sm uppercase tracking-widest font-bold">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DESTINATIONS */}

      <section className="max-w-7xl mx-auto py-24 px-4 md:px-6">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-3">
              Explore
            </p>

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase italic tracking-tight">
              Top Destinations
            </h2>
          </div>

          <button className="flex items-center gap-2 font-bold text-slate-700 hover:text-blue-600 transition-all">
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <motion.div
              whileHover={{ y: -6 }}
              key={dest.id}
              className="group relative rounded-[2rem] overflow-hidden shadow-xl h-[450px]"
            >
              <img
                src={dest.img}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>

              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-blue-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-2">
                  {dest.tag}
                </p>

                <h3 className="text-3xl font-black uppercase italic">
                  {dest.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}

      <section className="bg-white py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-4">
              What We Do
            </p>

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight">
              Corporate Travel
              <br />
              Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                whileHover={{ y: -8 }}
                key={i}
                className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:shadow-2xl transition-all"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-8">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-500 leading-relaxed text-sm">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="py-24 px-4 md:px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase text-blue-400 font-bold tracking-[0.3em] text-xs mb-4">
              Why Choose Us
            </p>

            <h2 className="text-4xl md:text-6xl font-black uppercase">
              Premium Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[2rem] p-8"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center mb-6">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-black mb-3">
                  {item.title}
                </h3>

                <p className="text-white/70 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}

      <section className="py-24 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-4">
              How It Works
            </p>

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase">
              Our Process
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {process.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="relative bg-slate-50 rounded-[2rem] p-8 border border-slate-100"
              >
                <div className="text-6xl font-black text-blue-100 mb-6">
                  {item.step}
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-4">
                  {item.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="py-24 px-4 md:px-6 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase text-blue-400 font-bold tracking-[0.3em] text-xs mb-4">
              Why Us
            </p>

            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-8">
              Premium Corporate
              <br />
              Experiences
            </h2>

            <div className="space-y-6">
              {[
                "Dedicated Travel Managers",
                "Luxury Stays & Transport",
                "End-to-End Event Planning",
                "24/7 Corporate Assistance",
                "Custom Packages For Teams",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-400" />

                  <p className="font-semibold text-white/80">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop"
              alt="Corporate"
              className="rounded-[2.5rem] shadow-2xl"
            />

            <div className="absolute -bottom-8 -left-8 bg-white text-slate-900 p-6 rounded-[2rem] shadow-2xl max-w-xs">
              <div className="flex items-center gap-2 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-5 h-5 text-yellow-500 fill-current"
                  />
                ))}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                “One of the most professional corporate travel
                companies we have worked with.”
              </p>

              <h4 className="font-black mt-4">Paytm Team</h4>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}

      <section className="py-24 px-4 md:px-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <BadgeCheck className="w-14 h-14 mx-auto mb-6" />

            <h3 className="text-5xl font-black mb-3">15+</h3>

            <p className="uppercase tracking-[0.3em] text-sm">
              Years Experience
            </p>
          </div>

          <div>
            <CalendarDays className="w-14 h-14 mx-auto mb-6" />

            <h3 className="text-5xl font-black mb-3">800+</h3>

            <p className="uppercase tracking-[0.3em] text-sm">
              Successful Events
            </p>
          </div>

          <div>
            <Users className="w-14 h-14 mx-auto mb-6" />

            <h3 className="text-5xl font-black mb-3">50K+</h3>

            <p className="uppercase tracking-[0.3em] text-sm">
              Happy Travelers
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}

      <section className="py-24 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs mb-4">
              Testimonials
            </p>

            <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase">
              What Brands Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, i) => (
              <motion.div
                whileHover={{ y: -6 }}
                key={i}
                className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 shadow-sm"
              >
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 text-yellow-500 fill-current"
                    />
                  ))}
                </div>

                <p className="text-slate-500 leading-relaxed mb-8">
                  {item.review}
                </p>

                <h3 className="font-black text-xl text-slate-900">
                  {item.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}

      <section className="py-24 px-4 md:px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">
          <div className="space-y-8">
            <p className="uppercase text-blue-600 font-bold tracking-[0.3em] text-xs">
              Let's Connect
            </p>

            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-slate-900">
              Plan Your
              <br />
              Next Corporate
              <br />
              Journey
            </h2>

            <p className="text-slate-500 leading-relaxed max-w-lg">
              Whether it’s a leadership retreat, team outing,
              conference, or international incentive tour —
              we handle everything with perfection.
            </p>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:border-blue-600"
              />

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:border-blue-600"
              />

              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:border-blue-600"
              />

              <input
                type="text"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="Company Name"
                className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:border-blue-600"
              />

              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Preferred Destination"
                className="w-full p-4 rounded-2xl border border-slate-200 outline-none focus:border-blue-600"
              />

              <button
                type="submit"
                disabled={status.loading}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 py-4 rounded-2xl font-black uppercase tracking-widest transition-all"
              >
                {status.loading ? "Sending..." : "Send Enquiry"}
              </button>

              {status.message && (
                <div
                  className={`text-center font-bold text-sm ${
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