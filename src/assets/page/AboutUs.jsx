import React, { useState, useEffect, useRef } from 'react';

const AboutUsPage = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => console.log("Video play blocked:", error));
    }
  }, []);

  const coreTeam = [
    { name: "Govind Gaur", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
    { name: "Madhusudan Jaju", role: "Head of Finance", img: "https://images.unsplash.com/photo-1519085184628-66e7371f4f82?auto=format&fit=crop&q=80&w=400" },
    { name: "Chirag Jain", role: "Head of Operations", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" },
    { name: "Support Lead", role: "Admin", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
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
      <header className="relative h-[40vh] sm:h-[60vh] w-full flex items-center justify-center overflow-hidden bg-slate-900">
        <video ref={videoRef} autoPlay loop muted playsInline className="absolute inset-0 z-0 w-full h-full object-cover opacity-65">
          <source src="/220296_medium.mp4" type="video/mp4" />
        </video>
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl sm:text-8xl font-black mb-4 tracking-tighter uppercase">Crafting <span className="text-blue-500">Memories</span></h1>
        </div>
      </header>

      {/* 2. WHAT WE STAND FOR / STORY SECTION */}
      <section className="py-16 md:py-22 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="rounded-[2rem] overflow-hidden shadow-md aspect-[4/3] lg:max-h-[450px] bg-slate-100">
          <img src="/pexels-karolina-2031292-30505922.jpg" alt="Our Journey" className="w-full h-full object-cover" />
        </div>
        <div className="space-y-4 lg:pr-6">
          <div className="w-12 h-1 bg-blue-600 mb-2"></div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight leading-tight">
            What do we stand for and <br />how did we reach to it?
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed font-medium pt-2">
            Remember the days when we used to fill our slam-books with career aspirations like scientist, teacher and doctor? Nobody at that time thought there could've been a career in Travelling, let alone being a travelpreneur! But as life happens, you understand that a career could be anything where you can be a problem-solver for the society.
          </p>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed font-medium">
            And that's how a few engineers from NIT Kurukshetra found that the travel industry in India needed a fresh burst of young energy! The need of the hour was to convert a dispersed agent based model to a more friendly, transparent and an accessible community for Indian travellers, and hence WanderOn. Let's have a closer look at the hustlers who're on a mission to stir up people's life with memorable experiences.
          </p>
        </div>
      </section>

      {/* 4. MEET OUR CORE TEAM - 2 Col Mobile / 4 Col Laptop */}
      <section className="py-20 text-center bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mb-12 uppercase">Meet Our Core Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {coreTeam.map((m, i) => (
              <div key={i} className="flex flex-col items-center group">
                <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full overflow-hidden mb-4 border-4 border-slate-50 shadow-md group-hover:scale-105 transition-transform duration-300 bg-slate-100">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-sm font-black text-slate-900 truncate w-full px-1">{m.name}</h3>
                <p className="text-blue-600 font-bold text-[9px] uppercase tracking-wider">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEAM GRID (Dreamers Section) - 2 Col Mobile / 4 Col Laptop */}
      <section className="py-16 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto border-t border-slate-100">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-slate-900">Meet the Dreamers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {team.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="mb-4 overflow-hidden rounded-[1.25rem] aspect-[3/4] shadow-sm bg-slate-100">
                <img src={member.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={member.name} />
              </div>
              <h4 className="text-xs sm:text-base font-black uppercase text-slate-900">{member.name}</h4>
              <p className="text-slate-400 font-bold text-[9px] sm:text-[11px] uppercase tracking-wider">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-16 bg-white px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-slate-100 p-4">
              <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full text-left font-bold text-xs uppercase text-slate-800">
                {faq.question}
              </button>
              {openFaq === index && <p className="mt-3 text-xs text-slate-600 leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;