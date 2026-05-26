import React from "react";

const CommunityTrips = () => {
  return (
    <div className="w-[92%] md:w-[85%] mx-auto mt-6 sm:mt-20">
      
      {/* Banner Container */}
      <div className="relative h-[90px] sm:h-[130px] lg:h-[150px] rounded-xl sm:rounded-2xl overflow-hidden shadow-md">
        
        {/* Real Dynamic Tropical Island Image right-aligned matching image_62308e.jpg */}
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80"
          alt="Upcoming Community Trips"
          className="w-full h-full object-cover object-right sm:object-center"
        />

        {/* Teal Cyan Overlaid Theme matching image_62308e.jpg */}
        {/* Added py-4 sm:py-6 for controlled vertical breathing room inside the overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#009cb4]/80 via-[#00b4d8]/70 to-[#0077b6]/40 flex items-center justify-center px-4 py-4 sm:py-6">
          
          {/* Main Typography Header Block Exactly Centered */}
          <div className="text-center text-white flex flex-col items-center justify-center">
            <p className="text-[10px] sm:text-xs lg:text-sm font-bold tracking-[0.2em] text-cyan-100 uppercase opacity-90">
              UPCOMING
            </p>

            {/* Custom Interactive Script Typography Look */}
            <h1 className="text-xl sm:text-4xl lg:text-5xl font-serif italic font-medium text-yellow-300 tracking-wide leading-tight my-0.5 sm:my-1 drop-shadow-sm">
              Community
            </h1>

            {/* Horizontal Line Rules styling wrapping text */}
            <div className="flex items-center justify-center gap-2 w-full mt-0.5">
              <div className="h-[1px] w-6 sm:w-12 bg-white/50"></div>
              <p className="text-[11px] sm:text-sm font-black tracking-[0.25em] text-white uppercase">
                TRIPS
              </p>
              <div className="h-[1px] w-6 sm:w-12 bg-white/50"></div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default CommunityTrips;