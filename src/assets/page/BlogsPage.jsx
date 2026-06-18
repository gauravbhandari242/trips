import React, { useState, useEffect, useRef } from 'react';

const STATIC_BLOGS = [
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

const BlogsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState(null);
  const [blogPosts, setBlogPosts] = useState(STATIC_BLOGS);
  const [loading, setLoading] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay prevented by browser:", error);
      });
    }
  }, []);

  // Fetch blogs from backend
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const _API = import.meta.env.VITE_API_URL || "http://localhost:5000";
        const res = await fetch(`${_API}/api/blogs`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          const mapped = data.data.map((b, i) => ({
            id: b._id || i,
            title: b.title || 'Untitled Blog',
            excerpt: b.content ? b.content.slice(0, 160) + '...' : '',
            category: b.category || 'Travel',
            date: b.createdAt ? new Date(b.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }) : '',
            readTime: `${Math.max(1, Math.ceil((b.content?.length || 300) / 200))} min read`,
            image: b.image || STATIC_BLOGS[i % STATIC_BLOGS.length].image,
          }));
          // Merge: dynamic blogs first, then any static extras not replaced
          setBlogPosts(mapped);
        }
      } catch (err) {
        console.log("Using static blog posts.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const categories = ['All', ...new Set(blogPosts.map(post => post.category).filter(Boolean))];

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
      <header className="relative h-[40vh] sm:h-[65vh] md:h-[60vh] w-full flex items-center justify-center overflow-hidden bg-slate-900">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 w-full h-full object-cover opacity-65"
        >
          <source src="/mixkit-waterfall-in-forest-2213-hd-ready.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/40 z-10"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <span className="text-blue-400 font-bold uppercase tracking-[0.3em] text-[9px] md:text-xs mb-3 block">WanderOn Journal</span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tighter leading-[0.95] text-white uppercase">
            Stories that <br className="hidden sm:block"/> Move You.
          </h1>
          <p className="text-white/80 text-xs sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed font-medium">
            Exploring the world one unforgettable story at a time.
          </p>
        </div>
      </header>

      {/* 2. CATEGORY BAR */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-[10px] md:text-xs font-black transition-all whitespace-nowrap uppercase tracking-widest border ${
                activeCategory === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-blue-400 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6">

        <div className="mb-10 border-l-4 border-blue-600 pl-4 sm:pl-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-900">Recent Dispatches</h2>
          <p className="text-slate-400 text-[10px] mt-0.5 font-bold tracking-widest uppercase">Latest Updates</p>
        </div>

        {/* 3. BLOG GRID */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 mb-20">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse flex flex-col gap-4">
                <div className="bg-slate-100 rounded-[2rem] aspect-[4/3]" />
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-5 bg-slate-100 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-full" />
              </div>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-24 text-slate-400">
            <p className="text-4xl mb-4">📭</p>
            <p className="font-bold">No blogs found in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12 mb-20">
            {filteredPosts.map((post) => (
              <article key={post.id} className="group cursor-pointer flex flex-col h-full bg-white transition-all duration-300">
                <div className="overflow-hidden aspect-[4/3] relative rounded-[2rem] mb-4 shadow-sm bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-[8px] font-black text-blue-600 uppercase tracking-wider shadow-md">
                    {post.category}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-[9px] font-bold uppercase tracking-widest mb-2.5">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-base sm:text-lg font-black mb-2 group-hover:text-blue-600 transition-colors leading-tight text-slate-900 line-clamp-2 uppercase tracking-tight">
                  {post.title}
                </h3>

                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 font-medium">
                  {post.excerpt}
                </p>

                <button className="mt-auto text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  Read Story <span>→</span>
                </button>
              </article>
            ))}
          </div>
        )}

        {/* 4. FAQ SECTION */}
        <section className="mb-24 max-w-3xl mx-auto px-2">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-5 py-4 text-left flex justify-between items-center bg-slate-50/70 hover:bg-slate-100/80 transition-colors"
                  >
                    <span className="font-bold text-xs sm:text-sm md:text-base text-slate-800 pr-4">{faq.question}</span>
                    <span className={`text-blue-600 text-xs transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <div className="px-5 py-4 bg-white border-t border-slate-50">
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. COMMUNITY SECTION */}
        <section className="bg-slate-50 rounded-[2.5rem] p-6 sm:p-10 md:p-16 mb-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black mb-8 text-center tracking-tight text-slate-900 uppercase italic">
              From the WanderOn Community
            </h2>
            <div className="space-y-10">
              <div className="border-b border-slate-200/80 pb-8">
                <h3 className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-3">The Himalayan Spirit</h3>
                <p className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed font-medium italic">
                  "There is something about the Spiti air that changes you. It's not just the oxygen levels or the biting cold; it's the silence. Standing at the Key Monastery, looking over the valley, you realize how small our daily problems really are."
                </p>
                <p className="mt-3 text-slate-400 text-[10px] font-bold uppercase tracking-wider">— WanderOn Traveler</p>
              </div>

              <div>
                <h3 className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-3">Why We Wander</h3>
                <p className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                  Traveling isn't always about luxury. Sometimes, it's about the shared maggi at a roadside stall, and the friends you make while shivering in a tent. Our mission is to create a community where every trip becomes a life-long memory.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-md shadow-blue-500/10 active:scale-95 transition-all w-full sm:w-auto text-center">
                    Explore More Stories
                  </button>
                  <button className="border-2 border-slate-200 text-slate-700 px-6 py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:border-slate-300 active:scale-95 transition-all w-full sm:w-auto text-center">
                    Our Mission
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default BlogsPage;