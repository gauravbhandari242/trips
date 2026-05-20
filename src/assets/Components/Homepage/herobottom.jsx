import React from "react";
import { FaStar, FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { SiTripadvisor } from "react-icons/si";

const Ratings = () => {
  return (
    /* 
       Key Changes:
       - 'flex-nowrap' ensures they stay in one row even on tiny phones.
       - 'overflow-x-auto' is a safety measure so it doesn't break the layout.
       - 'justify-between' spreads them out evenly.
    */
    <div className="flex flex-nowrap items-center justify-between bg-gray-100 px-3 py-4 md:px-10 md:py-6 rounded-2xl gap-2 md:gap-6 max-w-7xl mx-auto overflow-x-auto no-scrollbar">
      
      {/* Google */}
      <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
        <FcGoogle className="text-2xl md:text-4xl" />
        <div>
          <div className="flex items-center gap-0.5 font-bold text-sm md:text-lg">
            <FaStar className="text-orange-400" />
            <span>4.9</span>
          </div>
          <p className="text-[10px] md:text-sm text-gray-500 whitespace-nowrap">
            14K Reviews
          </p>
        </div>
      </div>

      {/* Vertical Divider (Optional - looks good in row view) */}
      <div className="h-8 w-[1px] bg-gray-300"></div>

      {/* TripAdvisor */}
      <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
        <SiTripadvisor className="text-2xl md:text-4xl text-green-500" />
        <div>
          <div className="flex items-center gap-0.5 font-bold text-sm md:text-lg">
            <FaStar className="text-orange-400" />
            <span>5.0</span>
          </div>
          <p className="text-[10px] md:text-sm text-gray-500 whitespace-nowrap">
            3.8K Reviews
          </p>
        </div>
      </div>

      {/* Vertical Divider */}
      <div className="h-8 w-[1px] bg-gray-300"></div>

      {/* Facebook */}
      <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
        <div className="bg-blue-600 text-white p-1.5 md:p-2.5 rounded-full">
          <FaFacebookF className="text-xs md:text-xl" />
        </div>
        <div>
          <div className="flex items-center gap-0.5 font-bold text-sm md:text-lg">
            <FaStar className="text-orange-400" />
            <span>4.9</span>
          </div>
          <p className="text-[10px] md:text-sm text-gray-500 whitespace-nowrap">
            1K Reviews
          </p>
        </div>
      </div>

    </div>
  );
};

export default Ratings;