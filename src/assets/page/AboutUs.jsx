import React, { useState, useEffect, useRef } from 'react';

const AboutUsPage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => console.log("Video play blocked:", error));
    }
  }, []);

  const stats = [
    { label: "Happy Travelers", value: "50K+" },
    { label: "Destinations", value: "120+" },
    { label: "Expert Guides", value: "300+" },
    { label: "Years Experience", value: "10+" },
  ];

  const team = [
    { name: "Arjun Mehta", role: "Founder & Explorer", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=500" },
    { name: "Sanya Iyer", role: "Head of Operations", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=500" },
    { name: "Leo Das", role: "Chief Travel Architect", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=500" },
    { name: "Riya Sharma", role: "Experience Designer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500" },
  ];

  const faqs = [
    { question: "How did WanderOn start?", answer: "It began in 2016 with three friends and a shared dream to make the Himalayas accessible to everyone seeking authentic adventure." },
    { question: "Do you focus on sustainable travel?", answer: "Yes, 100%. We work with local communities and follow a strict zero-waste policy on all our treks." },
    { question: "Can I join the team?", answer: "We're always looking for passionate explorers! Keep an eye on our community boards for lead trekking roles." }
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <header className="relative h-[60vh] md:h-[75vh] w-full flex items-center justify-center overflow-hidden bg-slate-900">
        <video ref={videoRef} autoPlay loop muted playsInline className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover opacity-60">
          <source src="/220296_medium.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-slate-900/40 z-10"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-7xl font-black mb-4 tracking-tighter leading-none uppercase">Crafting <span className="text-blue-500">Memories</span></h1>
          <p className="text-white/80 text-xs md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">Dedicated to authentic, sustainable, and life-changing travel.</p>
        </div>
      </header>

      {/* 2. STATS SECTION */}
      <section className="py-8 md:py-12 bg-blue-600 relative z-30 -mt-8 md:-mt-12 max-w-5xl mx-auto rounded-2xl md:rounded-[2rem] shadow-xl text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center px-4">
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="text-2xl md:text-4xl font-black">{stat.value}</div>
              <div className="text-blue-100 text-[8px] md:text-[10px] uppercase font-bold tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MISSION SECTION */}
      <section className="py-12 md:py-20 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="rounded-3xl overflow-hidden shadow-xl max-h-[450px]">
          <img src="/pexels-karolina-2031292-30505922.jpg" alt="Mission" className="w-full h-full object-cover" />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl md:text-5xl font-black text-slate-800 uppercase tracking-tighter">Our Mission Simple.</h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">Authentic local connections about authentic local connections and products in the Himalayas.</p>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">Local economic support, and witnessing paramount community, opportunity and communications.</p>
        </div>
      </section>

      {/* 4. OUR WARRIORS SECTION (NEWLY ADDED) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-slate-800 mb-16">Our <span className="font-black text-slate-700">WARRIORS</span> who have helped us build this holistic community</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Trip Captains", desc: "Our trip captains are nothing short of heroes. Brave, dynamic, and great leaders, they're certainly the showrunners." },
            { title: "Local Vendors", desc: "Being the bridge between the local vendors and the customers, we're very selective. We've found the most hospitable vendors." },
            { title: "Transport Drivers", desc: "We understand the responsibility of taking utmost care of our travelers. All drivers are local professionals." }
          ].map((w, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="text-4xl text-blue-600 mb-4">⚓</div>
              <h3 className="text-xl font-bold mb-2 uppercase">{w.title}</h3>
              <div className="w-12 h-1 bg-yellow-400 mb-4"></div>
              <p className="text-slate-500 text-sm">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. MEET OUR CORE TEAM (NEWLY ADDED) */}
      <section className="py-20 bg-slate-50 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 italic text-slate-800">Meet Our Team. <span className="font-normal text-slate-500">The ideal set of extraordinary people</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Govind Gaur", role: "CEO, Founder", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
              { name: "Madhusudan Jaju", role: "Head of Finance", img: "https://images.unsplash.com/photo-1519085184628-66e7371f4f82?auto=format&fit=crop&q=80&w=400" },
              { name: "Chirag Jain", role: "Head of Operations", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" }
            ].map((m, i) => (
              <div key={i} className="flex flex-col items-center group">
                <div className="w-44 h-44 rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-3xl font-black text-slate-800">{m.name}</h3>
                <p className="text-slate-500 font-bold mb-3">{m.role}</p>
                <div className="w-16 h-1 bg-yellow-400 mb-4"></div>
                <div className="flex gap-4 text-blue-600 font-bold"><span>LinkedIn</span><span>Insta</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TEAM GRID (Dreamers Section - Original) */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black text-center uppercase mb-12">Meet the Dreamers</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="mb-4 overflow-hidden rounded-2xl aspect-[3/4] shadow-md">
                <img src={member.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={member.name} />
              </div>
              <h4 className="text-sm md:text-lg font-black uppercase">{member.name}</h4>
              <p className="text-blue-600 font-bold text-[10px] uppercase">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BRANDS SECTION (NEWLY ADDED) */}
      <section className="py-20 text-center bg-white border-t border-slate-100">
        <h2 className="text-2xl font-black uppercase text-slate-800 mb-12 tracking-widest">BRANDS who trust us</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 px-6 opacity-60 grayscale items-center">
          {["TVS", "Concentrix", "Springworks", "Paytm", "HighLevel", "Biconomy", "Blue Tokai"].map((brand, i) => (
            <div key={i} className="text-lg font-bold text-slate-400">{brand}</div>
          ))}
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-16 bg-slate-50 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-black mb-10 text-center uppercase tracking-tight">Common Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full px-5 py-4 text-left flex justify-between items-center hover:bg-slate-50">
                  <span className="font-bold text-xs md:text-sm uppercase">{faq.question}</span>
                  <span className={`text-blue-600 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>▼</span>
                </button>
                {openFaq === index && <div className="px-5 py-4 border-t text-slate-600 text-xs md:text-sm">{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default AboutUsPage;