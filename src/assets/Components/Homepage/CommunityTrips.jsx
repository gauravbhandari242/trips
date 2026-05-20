import React from "react";

const CommunityTrips = () => {
  return (
    <div className="w-[90%] mx-auto mt-8">
      
      {/* Banner */}
      <div className="relative h-[120px] md:h-[150px] rounded-xl overflow-hidden">
        
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="community trips"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-teal-500/40 to-transparent flex items-center justify-center">
          
          <div className="text-center text-white">
            <p className="text-sm tracking-widest">
              UPCOMING
            </p>

            <h1 className="text-2xl md:text-4xl font-bold text-yellow-400">
              Community
            </h1>

            <p className="text-sm md:text-lg tracking-widest">
              TRIPS
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default CommunityTrips;
