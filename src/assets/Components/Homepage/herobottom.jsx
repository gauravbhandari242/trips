import React from "react";
import { FaStar, FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { SiTripadvisor } from "react-icons/si";

const Ratings = () => {
  return (
    // Tight top padding to blend smoothly with the Hero section
    <div className="w-full bg-transparent pt-2 sm:pt-4 pb-6 sm:pb-10 select-none">
      
      {/* Main Container:
        - Removed 'overflow-x-auto', 'snap-x', and 'flex-nowrap' (on mobile) to eliminate scrolling completely.
        - Grid layout on small screens ensures elements fit perfectly without overlapping.
      */}
      <div className="grid grid-cols-3 items-center max-w-5xl mx-auto px-4 sm:px-10 lg:px-16 gap-2 sm:flex sm:justify-between sm:gap-6">
        
        {/* ================================================= */}
        {/* 1. GOOGLE RATINGS LINK CARD */}
        {/* ================================================= */}
        <a 
          href="https://www.google.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-4 group outline-none"
        >
          <div className="transform scale-100 sm:scale-125 transition-transform duration-300 group-hover:scale-135 group-focus:scale-135">
            <FcGoogle className="text-3xl sm:text-4xl lg:text-5xl" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-0.5 sm:gap-1 font-extrabold text-sm sm:text-xl lg:text-2xl text-slate-800 transition-colors duration-200 group-hover:text-cyan-600">
              <FaStar className="text-amber-500 text-xs sm:text-lg lg:text-xl" />
              <span>4.9</span>
            </div>
            <p className="text-[10px] sm:text-xs lg:text-sm font-semibold text-gray-500 tracking-wide whitespace-nowrap mt-0.5">
              14K+ Reviews
            </p>
          </div>
        </a>

        {/* Vertical Divider - Hidden on mobile grid */}
        <div className="hidden sm:block h-10 sm:h-12 w-[1.5px] bg-gray-200/80 flex-shrink-0"></div>

        {/* ================================================= */}
        {/* 2. TRIPADVISOR RATINGS LINK CARD */}
        {/* ================================================= */}
        <a 
          href="https://www.tripadvisor.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-4 group outline-none"
        >
          <div className="transform scale-100 sm:scale-125 transition-transform duration-300 group-hover:scale-135 group-focus:scale-135">
            <SiTripadvisor className="text-3xl sm:text-4xl lg:text-5xl text-[#00AFEF]" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-0.5 sm:gap-1 font-extrabold text-sm sm:text-xl lg:text-2xl text-slate-800 transition-colors duration-200 group-hover:text-cyan-600">
              <FaStar className="text-amber-500 text-xs sm:text-lg lg:text-xl" />
              <span>5.0</span>
            </div>
            <p className="text-[10px] sm:text-xs lg:text-sm font-semibold text-gray-500 tracking-wide whitespace-nowrap mt-0.5">
              3.8K+ Reviews
            </p>
          </div>
        </a>

        {/* Vertical Divider - Hidden on mobile grid */}
        <div className="hidden sm:block h-10 sm:h-12 w-[1.5px] bg-gray-200/80 flex-shrink-0"></div>

        {/* ================================================= */}
        {/* 3. FACEBOOK RATINGS LINK CARD */}
        {/* ================================================= */}
        <a 
          href="https://www.facebook.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-4 group outline-none"
        >
          <div className="flex items-center justify-center bg-[#1877F2] text-white w-7 h-7 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full shadow-md shadow-blue-500/20 transform transition-transform duration-300 group-hover:scale-110 group-focus:scale-110">
            <FaFacebookF className="text-xs sm:text-lg lg:text-xl" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-0.5 sm:gap-1 font-extrabold text-sm sm:text-xl lg:text-2xl text-slate-800 transition-colors duration-200 group-hover:text-cyan-600">
              <FaStar className="text-amber-500 text-xs sm:text-lg lg:text-xl" />
              <span>4.9</span>
            </div>
            <p className="text-[10px] sm:text-xs lg:text-sm font-semibold text-gray-500 tracking-wide whitespace-nowrap mt-0.5">
              1K+ Reviews
            </p>
          </div>
        </a>

      </div>
    </div>
  );
};

export default Ratings;