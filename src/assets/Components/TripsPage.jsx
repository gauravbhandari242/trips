import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

// ✅ Central API config (change only here when deploying)
const BASE_URL =
  import.meta.env.MODE === "production"
    ? "https://your-backend.onrender.com"
    : "http://localhost:5000";

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const searchTerm =
    new URLSearchParams(location.search).get("search") || "";

  useEffect(() => {
    const fetchTrips = async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `${BASE_URL}/api/trips?search=${encodeURIComponent(searchTerm)}`
        );

        const result = await response.json();

        if (result.success) {
          setTrips(result.data);
        } else {
          setTrips([]);
        }
      } catch (error) {
        console.error("❌ Fetch Error:", error);
        setTrips([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          {searchTerm
            ? `Results for "${searchTerm}"`
            : "All Trips"}
          <span className="text-sm text-gray-500 ml-2">
            ({trips.length})
          </span>
        </h1>

        {loading ? (
          <div className="text-center py-20 text-cyan-600 font-bold">
            Loading...
          </div>
        ) : trips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <div
                key={trip._id}
                className="bg-white rounded-xl shadow-md overflow-hidden border"
              >
                <img
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <h3 className="font-bold text-lg">
                    {trip.title}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    📍 {trip.location}
                  </p>

                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-xl font-bold text-cyan-600">
                      ₹{trip.price.toLocaleString("en-IN")}
                    </span>

                    <button className="bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm">
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed">
            <h2 className="text-xl font-bold text-gray-400">
              Bhai, kuch nahi mila!
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}