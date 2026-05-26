import React, { useState, useEffect } from "react";

const Hero = () => {
  // Cursive / Script words matching the image vibes dynamically
  const words = ["Connecting People", "Creating Stories", "Exploring Horizons"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const currentFullText = words[currentWordIndex];
      
      if (!isDeleting) {
        // Typing letters forward
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        if (displayedText === currentFullText) {
          // Hold full text at peak before deleting
          setTypingSpeed(1800); 
          setIsDeleting(true);
        } else {
          setTypingSpeed(100);
        }
      } else {
        // Deleting letters backward smoothly
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        if (displayedText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(300);
        } else {
          setTypingSpeed(50);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section className="relative h-[30vh] sm:h-[70vh] w-full overflow-hidden select-none">
      
      {/* 1. Background Core Immersive Travel Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover z-[-1]"
      >
        <source src="/public/1409-147170113_medium.mp4" type="video/mp4" />
      </video>

      {/* 2. Custom Gradient Vignette Overlay to maintain visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-0"></div>

      {/* 3. Core Structural Typography Content Block */}
      {/* py-2 ensures content stays safely inside 30vh on tiny mobile views */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 max-w-5xl mx-auto py-2">
        
        {/* Main Solid Header Title: Optimized to text-xl on mobile so it never overflows */}
        <h1 className="text-xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-1 sm:mb-4 drop-shadow-md leading-[1.2]">
          Global Community of Travelers
        </h1>

        {/* Cursive Custom Styling Script Subheader */}
        {/* min-h and margins are drastically scaled down on phone views */}
        <div className="min-h-[30px] sm:min-h-[65px] flex items-center justify-center mb-2 sm:mb-8">
          <p className="text-base sm:text-4xl md:text-5xl text-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-wide font-medium italic font-serif">
            {displayedText}
            {/* Blinking typing vector cursor */}
            <span className="animate-pulse ml-0.5 text-white font-normal">|</span>
          </p>
        </div>

      </div>

    </section>
  );
};

export default Hero;