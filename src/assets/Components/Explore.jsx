import React from 'react';
import { HiOutlineClock, HiLocationMarker } from 'react-icons/hi';

const destinations = [
  { id: 1, name: 'LEH LADAKH', tagline: 'Where the mountains meet the sky', img: 'https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800' },
  { id: 2, name: 'Spiti Valley', tagline: 'Where adventure meets serenity', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800' },
  { id: 3, name: 'Kashmir', tagline: 'Paradise on Earth', img: 'https://images.unsplash.com/photo-1596395819057-e37f55a8510a?q=80&w=800' },
  { id: 4, name: 'Meghalaya', tagline: "Experience Nature's Majesty", img: 'https://images.unsplash.com/photo-1533550820246-43a4bb4c0716?q=80&w=800' },
  { id: 5, name: 'HIMACHAL BACKPACKING', tagline: 'Trek, Explore, Repeat', img: 'https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800' },
  { id: 6, name: 'Sikkim', tagline: 'Mountains, Monasteries & Magic', img: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=800' },
  { id: 7, name: 'Arunachal Pradesh', tagline: 'Land of Dawn-Lit Mountains', img: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=800' },
  { id: 8, name: 'Uttarakhand', tagline: 'The abode of gods', img: 'https://images.unsplash.com/photo-1583997052301-0042b33fc598?q=80&w=800' },
];

const packages = [
  {
    id: 1,
    title: '3D Bir Billing Escape: Paragliding, Rajgundha Valley...',
    price: '8,999',
    oldPrice: '9,999',
    duration: '2N/3D',
    location: 'Delhi - Delhi',
    img: 'https://images.unsplash.com/photo-1533550820246-43a4bb4c0716?q=80&w=800'
  },
  {
    id: 2,
    title: '3 Days Manali Kasol Trip from Delhi | Chalal Trek & Atal...',
    price: '9,499',
    oldPrice: '10,999',
    duration: '2N/3D',
    location: 'Delhi - Delhi',
    img: 'https://images.unsplash.com/photo-1605140882731-75d091c941f1?q=80&w=800'
  },
  {
    id: 3,
    title: '3 Days Triund Trek From Delhi: Dharamkot & McLeodGanj',
    price: '7,499',
    oldPrice: '8,999',
    duration: '2N/3D',
    location: 'delhi - delhi',
    img: 'https://images.unsplash.com/photo-1581791534721-e599df4417f7?q=80&w=800'
  },
  {
    id: 4,
    title: 'Kareri Lake Trek with McLeodganj: 3 Days Trip Fro...',
    price: '8,499',
    oldPrice: '9,999',
    duration: '2N/3D',
    location: 'Delhi - Delhi',
    img: 'https://images.unsplash.com/photo-1596395819057-e37f55a8510a?q=80&w=800'
  }
];

const ExplorePage = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Destinations Section */}
      <section className="max-w-7xl mx-auto py-12 px-4">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-[#006070] mb-12">
          Destinations
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {destinations.map((dest) => (
            <div key={dest.id} className="relative group cursor-pointer overflow-hidden rounded-3xl h-[250px] md:h-[350px] shadow-lg border-b-4 border-cyan-400">
              <img 
                src={dest.img} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col items-center justify-start pt-8 text-center px-2">
                <span className="text-[10px] md:text-xs text-white/90 uppercase tracking-widest mb-1 italic">
                  {dest.tagline}
                </span>
                <h3 className="text-white text-xl md:text-3xl font-bold tracking-tight uppercase px-4 leading-tight">
                  {dest.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Best Seller Section */}
      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold text-[#006070]">Best Seller Packages</h2>
            <p className="text-gray-500 mt-4 text-lg">Find your perfect travel experience with our top-rated packages</p>
            <div className="w-24 h-1 bg-yellow-400 mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-100 flex flex-col h-full">
                {/* Image & Price Tag */}
                <div className="relative h-56">
                  <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-yellow-300 text-black text-[11px] font-bold px-2 py-1 rounded shadow-md">
                    <span className="line-through opacity-60 mr-1">₹{pkg.oldPrice}/-</span>
                    <span>₹{pkg.price}/- onwards</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-grow justify-between">
                  <div>
                    <h4 className="font-bold text-sm md:text-[15px] leading-tight text-gray-800 mb-4 line-clamp-2">
                      {pkg.title}
                    </h4>
                    
                    <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-[11px] text-gray-600">
                           <span className="text-cyan-500 font-bold">Delhi • Manali • Jogini Fall</span>
                           <span className="text-blue-500">+4 More</span>
                        </div>
                    </div>
                  </div>

                  {/* Footer Info */}
                  <div className="flex items-center justify-between border-t pt-3 mt-2 text-xs font-semibold text-gray-700">
                    <div className="flex items-center gap-1">
                      <HiOutlineClock className="text-cyan-500 text-lg" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <HiLocationMarker className="text-cyan-500 text-lg" />
                      <span className="capitalize">{pkg.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExplorePage;