import React, { useState, useEffect, useRef } from 'react';

const BlogsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState(null);
  const videoRef = useRef(null);

  // Video autoplay fix for all browsers
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay prevented by browser:", error);
      });
    }
  }, []);

  const categories = ['All', 'Travel Tips', 'Destinations', 'Guides', 'Luxury', 'Budget'];

  const blogPosts = [
    { id: 1, title: "10 Hidden Gems in Himachal You Haven't Visited", excerpt: "Beyond Shimla and Manali lie pristine villages like Jibhi and Kalpa where time stands still. Experience the true silence of the mountains in these untouched paradises.", category: "Destinations", date: "May 10, 2026", readTime: "6 min read", image: "/pexels-chalta-phirta-307182428-20155881.jpg" },
    { id: 2, title: "The Blue Streets of Jodhpur: A Photo Guide", excerpt: "Navigate the labyrinthine alleys of the Sun City. We show you the best spots to capture the iconic blue houses without the tourist crowds.", category: "Destinations", date: "May 09, 2026", readTime: "5 min read", image: "/pexels-axp-photography-500641970-19195946.jpg" },
    { id: 3, title: "Bali Beyond Beaches: Ubud's Sacred Forests", excerpt: "Explore the emerald rice terraces and ancient temples of Ubud. Discover why the heart of Bali lies in its spiritual forests and artisan villages.", category: "Destinations", date: "May 07, 2026", readTime: "7 min read", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800" },
    { id: 4, title: "The Ultimate Solo Traveler's Packing Checklist", excerpt: "Packing light is an art. From multi-use gear to safety essentials, here is how to fit 2 weeks of travel into a single carry-on.", category: "Travel Tips", date: "May 08, 2026", readTime: "4 min read", image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&q=80&w=800" },
    { id: 5, title: "How to Hack Travel Insurance for Long Trips", excerpt: "Don't let emergencies ruin your adventure. Learn what to look for in a policy and how to claim effectively while abroad.", category: "Travel Tips", date: "May 04, 2026", readTime: "6 min read", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800" },
    { id: 6, title: "Mastering the Art of Slow Travel", excerpt: "Why rushing through 10 cities in 10 days is a mistake. Discover the joy of staying longer and connecting deeper with local cultures.", category: "Travel Tips", date: "May 01, 2026", readTime: "5 min read", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800" },
    { id: 7, title: "What is the Best Time to Visit the Swiss Alps?", excerpt: "From skiing in Zermatt to summer hiking in Interlaken, every season offers a different world in the heart of Europe.", category: "Guides", date: "May 05, 2026", readTime: "8 min read", image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&q=80&w=800" },
    { id: 8, title: "A Complete Guide to Iceland's Ring Road", excerpt: "The ultimate 10-day itinerary covering waterfalls, black sand beaches, and the dancing Northern Lights along Route 1.", category: "Guides", date: "April 25, 2026", readTime: "12 min read", image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=800" },
    { id: 9, title: "First-Timer's Guide to Japan's Shinkansen", excerpt: "Everything you need to know about the Bullet Train: JR Passes, luggage rules, and the best bento boxes for your journey.", category: "Guides", date: "April 20, 2026", readTime: "9 min read", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800" },
    { id: 10, title: "Top 5 Luxury Resorts for a Sustainable Honeymoon", excerpt: "Eco-friendly travel doesn't mean compromising on comfort. Discover villas that offer private pools and 100% solar power.", category: "Luxury", date: "May 02, 2026", readTime: "5 min read", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800" },
    { id: 11, title: "How to Travel Europe on a Student Budget", excerpt: "Train passes, hostels, and free walking tours. Learn how to see the continent's best sights without breaking the bank.", category: "Budget", date: "April 28, 2026", readTime: "10 min read", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800" },
    { id: 12, title: "Bangkok Street Food: A Luxury for the Senses", excerpt: "You don't need a Michelin star to eat like royalty. Dive into the best stalls in Sukhumvit for the most authentic Pad Thai.", category: "Budget", date: "April 15, 2026", readTime: "7 min read", image: "https://images.unsplash.com/photo-1552334405-4929565998d5?auto=format&fit=crop&q=80&w=800" }
  ];

  const faqs = [
    { question: "How often are new blogs published?", answer: "We release new travel stories every week, featuring local guides and community experiences." },
    { question: "Can I contribute my own travel stories?", answer: "Yes! We love hearing from our travelers. Send your stories to our community board." },
    { question: "Are these guides suitable for budget travel?", answer: "Absolutely. We have a dedicated category for budget-friendly expeditions and tips." }
  ];

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION (With Video) */}
      <header className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center overflow-hidden bg-slate-900">
        <video 
          ref={videoRef}
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover opacity-70"
        >
          <source src="/mixkit-waterfall-in-forest-2213-hd-ready.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        <div className="absolute inset-0 bg-black/30 z-10"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <span className="text-blue-400 font-bold uppercase tracking-[0.3em] text-[9px] md:text-xs mb-3 block">WanderOn Journal</span>
          <h1 className="text-4xl md:text-8xl font-black mb-4 tracking-tighter leading-none text-white">
            Stories that <br className="hidden md:block"/> Move You.
          </h1>
          <p className="text-white/90 text-sm md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Exploring the world one story at a time.
          </p>
        </div>
      </header>

      {/* 2. CATEGORY BAR (Sticky) */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-2 md:gap-4 overflow-x-auto no-scrollbar md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-[10px] md:text-xs font-black transition-all whitespace-nowrap uppercase tracking-widest border ${
                activeCategory === cat 
                ? 'bg-blue-600 border-blue-600 text-white shadow-lg' 
                : 'bg-white border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-12 px-6">
        
        <div className="mb-12 border-l-4 border-blue-600 pl-6">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">Recent Dispatches</h2>
            <p className="text-slate-400 text-xs mt-1 font-bold tracking-widest uppercase">Latest Updates</p>
        </div>

        {/* 3. BLOG GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-y-12 md:gap-x-10 mb-24">
          {filteredPosts.map((post) => (
            <article key={post.id} className="group cursor-pointer flex flex-col h-full bg-white transition-all duration-500">
              <div className="overflow-hidden aspect-[4/3] relative rounded-3xl mb-5 shadow-sm">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 left-4 bg-white px-3 py-1.5 rounded-full text-[8px] font-black text-blue-600 uppercase tracking-tighter shadow-xl">
                  {post.category}
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-400 text-[9px] font-black uppercase tracking-widest mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-lg md:text-xl font-black mb-3 group-hover:text-blue-600 transition-colors leading-tight text-slate-900">
                {post.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2 font-medium">
                {post.excerpt}
              </p>
              <button className="mt-auto text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2">
                Read Story <span>→</span>
              </button>
            </article>
          ))}
        </div>

        {/* 4. FAQ SECTION (Responsive) */}
        <section className="mb-24 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-100 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-all"
                >
                  <span className="font-bold text-sm md:text-base">{faq.question}</span>
                  <span className={`text-blue-600 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}>▼</span>
                </button>
                {openFaq === index && (
                  <div className="px-6 py-5 bg-white border-t border-slate-100 animate-slide-down">
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 5. COMMUNITY SECTION */}
        <section className="bg-slate-50 rounded-[3rem] p-8 md:p-16 mb-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-black mb-10 text-center tracking-tight text-slate-800">From the WanderOn Community</h2>
            <div className="space-y-12">
              <div className="border-b border-slate-200 pb-10">
                <h3 className="text-blue-600 font-black uppercase tracking-widest text-xs mb-4">The Himalayan Spirit</h3>
                <p className="text-slate-700 text-base md:text-lg leading-relaxed font-medium italic">
                  "There is something about the Spiti air that changes you. It's not just the oxygen levels or the biting cold; it's the silence. Standing at the Key Monastery, looking over the valley, you realize how small our daily problems really are."
                </p>
                <p className="mt-4 text-slate-400 text-xs font-bold uppercase">— WanderOn Traveler</p>
              </div>
              <div>
                <h3 className="text-blue-600 font-black uppercase tracking-widest text-xs mb-4">Why We Wander</h3>
                <p className="text-slate-700 text-base md:text-lg leading-relaxed font-medium">
                  Traveling isn't always about luxury. Sometimes, it's about the shared maggi at a roadside stall, and the friends you make while shivering in a tent. Our mission is to create a community where every trip becomes a life-long memory.
                </p>
                <div className="flex gap-4 mt-8">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95">Explore More Stories</button>
                    <button className="border-2 border-slate-200 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white active:scale-95">Our Mission</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-down { animation: slideDown 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default BlogsPage;