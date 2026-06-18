import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Heart,
  ShieldCheck,
  Leaf,
  Users,
  Award,
  ArrowRight,
  ChevronDown,
  Globe,
  Sparkles,
  Briefcase,
  MapPin
} from 'lucide-react';

const AboutUsPage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState("story");
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => console.log("Video play blocked:", error));
    }
  }, []);

  const coreTeam = [
    {
      name: "Govind Gaur",
      role: "CEO & Founder",
      bio: "NIT Kurukshetra alumnus. Visionary leading the travel community revolution in India.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Madhusudan Jaju",
      role: "Head of Finance",
      bio: "Keeping WanderOn robust and ensuring sustainable capital growth across all sectors.",
      img: "https://images.unsplash.com/photo-1519085184628-66e7371f4f82?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Chirag Jain",
      role: "Head of Operations",
      bio: "Mastermind of safety compliance, logistics management, and extreme weather planning.",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Support Lead",
      role: "Admin & Operations",
      bio: "Managing guest experiences and coordinating emergency response networks 24/7.",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const team = [
    { name: "Arjun Mehta", role: "Founder & Explorer", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=500" },
    { name: "Sanya Iyer", role: "Head of Operations", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=500" },
    { name: "Leo Das", role: "Chief Travel Architect", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=500" },
    { name: "Riya Sharma", role: "Experience Designer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500" },
  ];

  const values = [
    {
      title: "Sustainability First",
      desc: "We strictly follow a zero-waste policy on all treks and collaborate with local hosts to minimize environmental footprints.",
      icon: <Leaf className="w-6 h-6 text-emerald-500" />
    },
    {
      title: "Local Community Empowerment",
      desc: "By employing local guides, using native homestays, and procuring local assets, we reinvest back into the community.",
      icon: <Users className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Uncompromised Safety Standards",
      desc: "Our high-altitude safety networks, satellite transceivers, and first-aid certified leaders are ready for extreme setups.",
      icon: <ShieldCheck className="w-6 h-6 text-rose-500" />
    },
    {
      title: "Radical Transparency",
      desc: "No hidden charges, honest local schedules, and direct coordination with no intermediate commission-seeking layers.",
      icon: <Award className="w-6 h-6 text-amber-500" />
    }
  ];

  const milestones = [
    { year: "2016", title: "The Spark", desc: "Three NIT Kurukshetra friends start WanderOn with a single laptop and a deep love for the Himalayas." },
    { year: "2018", title: "Going National", desc: "Successfully completed our 1,000th trip and expanded off-beat circuits to Sikkim and Rajasthan." },
    { year: "2020", title: "Community Launch", desc: "Introduced digital interactive community boards and remote host partnerships for micro-operations." },
    { year: "2023", title: "50K Milestone", desc: "Celebrated 50,000 happy travelers, went 100% plastic-neutral on all base campsites." }
  ];

  const faqs = [
    { question: "How did WanderOn start?", answer: "It began in 2016 with three friends from NIT Kurukshetra and a shared dream to convert dispersed, agent-based traveling into a transparent, young-energy community." },
    { question: "Do you focus on sustainable travel?", answer: "Yes, absolutely! We strictly practice zero-waste operations on trails, support local homestay chains, and minimize plastic pollution across our remote clusters." },
    { question: "Can I join the team?", answer: "We're always on the lookout for bold dreamers, certified mountaineering leads, and customer experience champions. Head to our Careers section or message us!" }
  ];

  const stats = [
    { value: "50,000+", label: "Happy Explorers", icon: <Users className="w-5 h-5 text-indigo-400" /> },
    { value: "500+", label: "Unique Routes", icon: <Compass className="w-5 h-5 text-emerald-400" /> },
    { value: "100%", label: "Zero-Waste Policy", icon: <Leaf className="w-5 h-5 text-teal-400" /> },
    { value: "99.9%", label: "Safety Success Rate", icon: <ShieldCheck className="w-5 h-5 text-rose-400" /> }
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans text-slate-900 overflow-x-hidden selection:bg-indigo-600 selection:text-white">

      {/* HERO SECTION WITH VIDEO BACKGROUND */}
      <header className="relative min-h-[40vh] md:min-h-[60vh] w-full flex items-center justify-center overflow-hidden bg-slate-90">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950 z-10" />
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105"
          >
            <source src="/220296_medium.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-indigo-300 text-[10px] md:text-xs font-black uppercase tracking-[0.25em] mb-6 shadow-lg">
              <Sparkles className="w-3.5 h-3.5" /> Who We Are
            </span>

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter leading-none mb-6">
              CRAFTING<br />
              <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                MEMORIES
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-10">
              An NIT Kurukshetra initiative transforming Indian travel culture through transparent, sustainable, and highly community-driven expeditions.
            </p>
          </motion.div>
        </div>
      </header>

      {/* FLOATING STATS GRID */}
      <section className="max-w-6xl mx-auto px-4 relative z-30 -mt-16 md:-mt-24 mb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              whileHover={{ y: -5 }}
              key={i}
              className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/40 flex items-center gap-4"
            >
              <div className="p-3.5 rounded-2xl bg-indigo-50 shrink-0">
                {stat.icon}
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight leading-tight">
                  {stat.value}
                </h3>
                <p className="text-slate-400 font-black text-[9px] uppercase tracking-wider mt-0.5">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. THE ORIGIN & STORY SECTION */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-indigo-100 rounded-[3.5rem] -rotate-3 transition-transform duration-500 group-hover:rotate-0" />
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3] bg-slate-100 border border-slate-100">
              <img
                src="/pexels-karolina-2031292-30505922.jpg"
                alt="Our Journey"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-3xl border border-slate-100 shadow-xl hidden md:block max-w-xs">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest block mb-1">NIT Kurukshetra Origin</span>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                "We found that the travel industry in India needed a fresh burst of young energy!"
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:pr-8">
            <span className="text-indigo-600 text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <Compass className="w-4 h-4" /> The Road Traveled
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-[1.05] tracking-tight uppercase">
              What do we stand for & <br />
              <span className="bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">how did we reach here?</span>
            </h2>

            <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
              Remember the days when we used to fill our slam-books with career aspirations like scientist, teacher and doctor? Nobody at that time thought there could've been a career in Travelling, let alone being a travelpreneur! But as life happens, you understand that a career could be anything where you can be a problem-solver for the society.
            </p>

            <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
              And that's how a few engineers from NIT Kurukshetra found that the travel industry in India needed a fresh burst of young energy! The need of the hour was to convert a dispersed agent-based model to a more friendly, transparent, and highly accessible community for Indian travellers, and hence WanderOn was born.
            </p>

            <div className="pt-4 flex gap-4">
              <div className="bg-white border border-slate-100 p-4 rounded-2xl flex-1 text-center shadow-sm">
                <Globe className="w-5 h-5 text-indigo-600 mx-auto mb-2" />
                <h4 className="font-black text-xs uppercase text-slate-800">50+ Hubs</h4>
              </div>
              <div className="bg-white border border-slate-100 p-4 rounded-2xl flex-1 text-center shadow-sm">
                <ShieldCheck className="w-5 h-5 text-indigo-600 mx-auto mb-2" />
                <h4 className="font-black text-xs uppercase text-slate-800">Certified Safely</h4>
              </div>
              <div className="bg-white border border-slate-100 p-4 rounded-2xl flex-1 text-center shadow-sm">
                <Leaf className="w-5 h-5 text-indigo-600 mx-auto mb-2" />
                <h4 className="font-black text-xs uppercase text-slate-800">100% Eco</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES SECTION */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden mb-24">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-15" />
        <div className="absolute -right-24 -top-24 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 md:px-12 relative z-10">
          <div className="text-center mb-16">
            <span className="text-indigo-400 text-xs font-black uppercase tracking-widest">WanderOn DNA</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase mt-2 tracking-tight">Our Core Values</h2>
            <p className="text-slate-400 max-w-lg mx-auto text-xs sm:text-sm mt-3 leading-relaxed">
              We stand firm on a foundation of ecological care, security, and true local integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-all duration-300 group flex items-start gap-5"
              >
                <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-indigo-500/20 transition-all shrink-0">
                  {v.icon}
                </div>
                <div>
                  <h4 className="text-lg font-black uppercase mb-2 tracking-tight text-white">{v.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STORY TIMELINE / MILESTONES */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 mb-24">
        <div className="text-center mb-16">
          <span className="text-indigo-600 text-xs font-black uppercase tracking-widest">Our Progress</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-2">WanderOn Milestones</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {milestones.map((mil, i) => (
            <div key={i} className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm relative group hover:shadow-xl transition-all duration-300">
              <span className="text-4xl font-black text-indigo-500/20 absolute right-6 top-6 transition-colors group-hover:text-indigo-500/40">
                {mil.year}
              </span>
              <h4 className="font-black text-lg text-slate-800 uppercase mb-3 mt-4 tracking-tight">
                {mil.title}
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                {mil.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. MEET OUR CORE TEAM */}
      <section className="py-20 bg-white mb-24 border-t border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-indigo-600 text-xs font-black uppercase tracking-widest">The Hustlers</span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mt-2 uppercase">Meet Our Core Team</h2>
            <p className="text-slate-400 max-w-md mx-auto text-xs sm:text-sm mt-3 leading-relaxed">
              Highly passionate engineering minds organizing the travel eco-system.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreTeam.map((m, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100/50 rounded-3xl p-6 text-center group hover:bg-white hover:shadow-2xl hover:border-slate-100 transition-all duration-300">
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-white shadow-md group-hover:scale-105 transition-transform duration-300 bg-slate-100">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-base font-black text-slate-900 mb-1">{m.name}</h3>
                <p className="text-indigo-600 font-black text-[9px] uppercase tracking-widest mb-3">{m.role}</p>
                <p className="text-slate-400 text-xs leading-relaxed font-medium px-2">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TEAM GRID (Dreamers Section) */}
      <section className="py-12 px-4 sm:px-6 max-w-6xl mx-auto mb-24">
        <div className="text-center mb-16">
          <span className="text-indigo-600 text-xs font-black uppercase tracking-widest">The Nomads</span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-slate-900 mt-2">Meet the Dreamers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="mb-4 overflow-hidden rounded-[2rem] aspect-[3/4] shadow-md border border-slate-100 bg-slate-100 relative">
                <img
                  src={member.img}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  alt={member.name}
                />
              </div>
              <h4 className="text-sm sm:text-base font-black uppercase text-slate-900">{member.name}</h4>
              <p className="text-slate-400 font-black text-[9px] sm:text-[10px] uppercase tracking-wider">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CAREERS CTA - JOIN THE TRIBE */}
      <section className="max-w-6xl mx-auto px-4 mb-24">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 rounded-[3rem] p-10 md:p-20 text-white flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] opacity-10" />
          <div className="absolute -left-16 -top-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all" />

          <div className="relative z-10 max-w-xl space-y-4">
            <span className="text-indigo-400 text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Careers at WanderOn
            </span>
            <h3 className="text-3xl md:text-5xl font-black mb-2 tracking-tight uppercase leading-none">
              Become a <span className="text-indigo-300 italic font-light">Trek Leader</span> <br />or Travel Architect
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We're always on the lookout for bold, outdoor-loving hearts. If you are certified by NIM/HMI, or possess operations execution expertise, apply today!
            </p>
          </div>

          <button
            onClick={() => window.location.href = '/customized'}
            className="w-full lg:w-auto bg-white text-slate-950 font-black text-xs uppercase tracking-widest px-8 py-5 rounded-2xl hover:bg-indigo-400 hover:text-slate-950 transition-all duration-300 shadow-xl shrink-0 flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95"
          >
            Join Our Team <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black uppercase text-slate-900">Good To Know</h2>
            <p className="text-slate-400 text-xs md:text-sm mt-3">FAQ & Community guidelines.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 md:p-8 flex items-center justify-between text-left hover:bg-slate-50 transition-all"
                >
                  <span className="font-black text-slate-800 text-sm md:text-base pr-4 leading-tight uppercase">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-indigo-600 transition-transform duration-500 shrink-0 ${openFaq === index ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 md:px-8 pb-6"
                    >
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed border-t border-slate-50 pt-5">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;