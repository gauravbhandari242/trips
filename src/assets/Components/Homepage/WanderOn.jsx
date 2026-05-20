import React from 'react';

const WhyWanderOn = () => {
  const features = [
    {
      title: "No Third Party Mess",
      description: "100 percent in-house operations for all trips! No third parties involved, hence no fishy claims!",
      icon: "👥",
    },
    {
      title: "Transparency & Security",
      description: "Real time monitoring of all trips by ground team! All routes and weather conditions are accurately updated!",
      icon: "🔍",
    },
    {
      title: "Co-Travelers Filtering",
      description: "Multi-step filtering to bring only like-minded people together! That's our key to have fuss-free trips!",
      icon: "⚙️",
    },
    {
      title: "One Stop Hassle Free Experience",
      description: "Comfortable stays, trained drivers, hospitable staff and friendly trip leaders put together for you!",
      icon: "🏅",
    }
  ];

  return (
    <section className="bg-white py-12">
      {/* 
          Main Layout Container:
          - px-4 for mobile (essential to prevent text hitting screen edges)
          - lg:px-20 for desktop (as per your requirement)
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-12 lg:px-20">
        
        {/* Section Heading - Adjusted text size for mobile */}
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">
          Why <span className="text-cyan-500">WanderOn?</span>
        </h2>

        {/* 
            Responsive Grid Logic:
            - grid-cols-1: Single column on phones (best readability)
            - md:grid-cols-2: Two columns on tablets
            - lg:grid-cols-4: Your requested desktop view
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="relative group border border-cyan-500/30 rounded-2xl p-6 flex flex-col h-full bg-white shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
            >
              {/* Decorative Background Waves */}
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
                <svg width="80" height="80" viewBox="0 0 100 100">
                   <path d="M0 20 Q 50 0 100 20" fill="none" stroke="currentColor" className="text-cyan-500" strokeWidth="2" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-cyan-500 mb-4 leading-tight">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow">
                {item.description}
              </p>

              {/* Icon / Illustration Placeholder */}
              <div className="mt-auto flex justify-center items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-cyan-50 rounded-full flex items-center justify-center text-3xl md:text-4xl">
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </span>
                </div>
              </div>
              
              {/* Bottom decorative shapes */}
              <div className="absolute bottom-2 left-2 flex gap-1 opacity-40">
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWanderOn;