import React, { useState } from "react";

const GiftCardsPage = () => {
  const [activeTab, setActiveTab] = useState("Gift Cards");
  const [openFaq, setOpenFaq] = useState(0);

  const categories = [
    {
      title: "Love across every mile",
      img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=600",
      label: "Happy Valentine's Day",
    },
    {
      title: "Partners in All Things Crazy!",
      img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=600",
      label: "BEST FRIENDS FOREVER",
    },
    {
      title: "Bond of Mischief!",
      img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=600",
      label: "BEST SIBLINGS",
    },
    {
      title: "To Many More Years!",
      img: "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=600",
      label: "Happy Birthday",
    },
    {
      title: "Lovingly Hitched!",
      img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600",
      label: "HAPPY WEDDING",
    },
    {
      title: "To The Moments That Matter!",
      img: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=600",
      label: "Perfect Family Vacay",
    },

    // NEW CARDS
    {
      title: "Adventure Begins Here",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=600",
      label: "Adventure Trips",
    },
    {
      title: "Beach Days Forever",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600",
      label: "Beach Escapes",
    },
    {
      title: "Luxury Staycation",
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600",
      label: "Luxury Resorts",
    },
  ];

  const faqs = [
    {
      question: "How long are gift cards valid?",
      answer:
        "All gift cards are valid for 2 years from the date of purchase.",
    },
    {
      question: "Can I transfer my gift card?",
      answer:
        "Yes, gift cards are transferable to friends and family members.",
    },
    {
      question: "Can I redeem partial amounts?",
      answer:
        "Yes, unused balance remains active until the full amount is used.",
    },
    {
      question: "Can I combine gift cards with discounts?",
      answer:
        "Gift cards cannot be combined with promotional discount coupons.",
    },
  ];

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 overflow-x-hidden">

      {/* HERO SECTION */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">

        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-110"
        >
          <source
            src="/3967-175963622_medium.mp4"
            type="video/mp4"
          />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/55"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">

          <p className="text-cyan-400 uppercase tracking-[0.3em] text-xs font-black mb-3 md:mb-5">
            Travel Gift Cards
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none uppercase">
            Gift
            <span className="block text-cyan-400">
              Memories
            </span>
          </h1>

          <p className="mt-4 text-white/80 text-xs md:text-base leading-relaxed max-w-xl mx-auto">
            Surprise your loved ones with unforgettable
            travel experiences, luxury escapes, and
            adventure-filled journeys.
          </p>

          <button className="mt-6 bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl">
            Buy Gift Card
          </button>
        </div>
      </section>

      {/* TABS */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto py-3 px-4">
          <div className="flex overflow-x-auto no-scrollbar justify-start md:justify-center gap-3">

            {[
              "Gift Cards",
              "Terms and Conditions",
              "Redemption Process",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-5 py-3 rounded-full text-xs md:text-sm font-black transition-all border flex-shrink-0 ${
                  activeTab === tab
                    ? "bg-cyan-500 text-white border-cyan-500 shadow-lg shadow-cyan-100"
                    : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {tab}
              </button>
            ))}

          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto mt-10 md:mt-16 px-4 md:px-6">

        {/* GIFT CARDS */}
        {activeTab === "Gift Cards" && (
          <div>

            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-5xl font-black mb-4">
                Choose Your Perfect Gift
              </h2>

              <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-lg">
                Beautifully crafted travel gift cards for
                every special moment and celebration.
              </p>
            </div>

            {/* Set explicitly to 2 columns on mobile view, shifting to 3 columns on desktop md: break point */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8 md:gap-10">

              {categories.map((item, idx) => (
                <div
                  key={idx}
                  className="group cursor-pointer text-center"
                >

                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:rounded-[2.5rem] border-4 sm:border-[10px] border-white shadow-md sm:shadow-xl group-hover:shadow-2xl transition-all duration-500">

                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col items-center justify-start pt-6 sm:pt-10 p-3 sm:p-6 text-center">

                      <h3 className="text-white text-xs sm:text-xl md:text-2xl font-black uppercase leading-tight tracking-tight line-clamp-2">
                        {item.label}
                      </h3>

                    </div>
                  </div>

                  <p className="mt-3 sm:mt-6 text-xs sm:text-base md:text-lg font-black text-slate-800 group-hover:text-cyan-500 transition-colors line-clamp-1">
                    {item.title}
                  </p>
                </div>
              ))}

            </div>
          </div>
        )}

        {/* TERMS */}
        {activeTab === "Terms and Conditions" && (
          <div className="max-w-4xl mx-auto">

            <div className="flex items-center gap-4 mb-10">
              <div className="w-2 h-10 bg-cyan-500 rounded-full"></div>

              <h2 className="text-3xl md:text-5xl font-black">
                Terms & Conditions
              </h2>
            </div>

            <div className="bg-slate-50 rounded-[2rem] p-8 md:p-12 border border-slate-100">

              <ul className="space-y-6">

                {[
                  "Only one gift voucher can be applied per booking.",
                  "Partial redemption is allowed until the voucher's full value is utilized.",
                  "Gift vouchers are valid for 2 years from date of purchase.",
                  "Gift cards are non-refundable once purchased.",
                  "Redeemable across all trip packages except flights.",
                  "Gift vouchers are transferable to friends/family.",
                  "Cannot be combined with promotional discount coupons.",
                ].map((text, i) => (
                  <li
                    key={i}
                    className="flex gap-4 items-start"
                  >

                    <span className="w-7 h-7 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">
                      ✓
                    </span>

                    <p className="text-slate-600 text-sm md:text-base font-medium leading-relaxed">
                      {text}
                    </p>
                  </li>
                ))}

              </ul>
            </div>
          </div>
        )}

        {/* REDEMPTION */}
        {activeTab === "Redemption Process" && (
          <div className="max-w-4xl mx-auto">

            <div className="flex items-center gap-4 mb-10">
              <div className="w-2 h-10 bg-cyan-500 rounded-full"></div>

              <h2 className="text-3xl md:text-5xl font-black">
                Redemption Process
              </h2>
            </div>

            <div className="space-y-6">

              {[
                "Visit our website and browse destinations.",
                "Select your preferred travel package.",
                "Share your gift card code with our experts.",
                "Enjoy your unforgettable journey!",
              ].map((step, i) => (
                <div
                  key={i}
                  className="bg-white border border-slate-100 rounded-3xl p-6 flex gap-5 items-start shadow-sm hover:shadow-xl transition-all"
                >

                  <div className="w-14 h-14 rounded-2xl bg-cyan-500 text-white flex items-center justify-center font-black text-xl flex-shrink-0">
                    {i + 1}
                  </div>

                  <div>
                    <p className="text-slate-700 font-bold text-sm md:text-lg leading-relaxed">
                      {step}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>
        )}

        {/* FAQ SECTION */}
        <section className="max-w-4xl mx-auto mt-24">

          <div className="text-center mb-12">
            <p className="text-cyan-500 uppercase tracking-[0.3em] text-xs font-black mb-4">
              FAQs
            </p>

            <h2 className="text-3xl md:text-5xl font-black">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-5">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-3xl overflow-hidden bg-white shadow-sm"
              >

                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full flex items-center justify-between text-left p-6 md:p-8"
                >

                  <span className="font-black text-slate-800 text-sm md:text-lg">
                    {faq.question}
                  </span>

                  <span className="text-2xl font-black text-cyan-500">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="px-6 md:px-8 pb-6">
                    <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}

          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="mt-24 border-t border-slate-100 py-12 text-center px-4">

        <div className="bg-slate-900 text-white inline-block px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-5">
          Safe Payments
        </div>

        <p className="text-slate-400 text-xs">
          © 2026 TravelTales. All rights reserved.
        </p>
      </footer>

      {/* HIDE SCROLLBAR */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default GiftCardsPage;