import React from "react";

const Hero = () => {
  return (
    <section className="relative h-150 w-full overflow-hidden">
      
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover z-[-1]"
      >
        <source src="https://www.w3schools.com/howto/rain.mp4" type="video/mp4" />
      </video>

      {/* Optional Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Global Community of Travelers

        </h1>
        <p className="text-lg md:text-xl mb-6">
           Creating Stories


        </p>
        <button className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-lg text-white text-lg">
          Get Started
        </button>
      </div>

    </section>
  );
};

export default Hero;