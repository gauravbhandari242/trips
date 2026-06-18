import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const FALLBACK_IMG = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop";

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const searchTerm = new URLSearchParams(location.search).get("search") || "";

  useEffect(() => {
    const fetchTrips = async () => {
      setLoading(true);
      try {
        const url = searchTerm
          ? `${API_URL}/api/trips?search=${encodeURIComponent(searchTerm)}`
          : `${API_URL}/api/trips`;
        const response = await fetch(url);
        const result = await response.json();
        if (result.success) setTrips(result.data);
        else setTrips([]);
      } catch (error) {
        console.error("Fetch Error:", error);
        setTrips([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {searchTerm ? (
              <span>Results for <span className="text-[#00bcd4]">"{searchTerm}"</span></span>
            ) : "All Trips"}
            <span className="text-sm font-normal text-gray-400 ml-2">({trips.length})</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse">
                <div className="w-full h-48 bg-gray-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-8 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : trips.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {trips.map((trip) => (
              <div key={trip._id}
                className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={trip.image || trip.mainImage || FALLBACK_IMG}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMG; }}
                  />
                  {trip.category && (
                    <span className="absolute top-3 left-3 bg-[#00bcd4] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {trip.category}
                    </span>
                  )}
                  {trip.duration && (
                    <span className="absolute top-3 right-3 bg-black/60 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {trip.duration}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm text-gray-900 line-clamp-2 mb-1 leading-snug">{trip.title}</h3>
                  <p className="text-gray-400 text-xs flex items-center gap-1 mb-3">📍 {trip.location}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <p className="text-[9px] text-gray-400 font-medium uppercase tracking-wide">Starting from</p>
                      <span className="text-lg font-black text-[#00bcd4]">
                        ₹{Number(trip.price).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <button className="bg-[#00bcd4] hover:bg-[#00acc1] active:scale-95 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <div className="text-6xl mb-4">🏔️</div>
            <h2 className="text-xl font-bold text-gray-400 mb-2">
              {searchTerm ? `No trips found for "${searchTerm}"` : "No trips available yet"}
            </h2>
            <p className="text-gray-400 text-sm">Try a different search or check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
}