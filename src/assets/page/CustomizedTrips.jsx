const _API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
import toast from 'react-hot-toast';
import React, { useState } from "react";
import { Send, MapPin, Calendar, Users } from "lucide-react";

export default function CustomizedTrips() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    travelers: "1",
    message: "",
    // Adding source to help the backend categorize the lead
    source: "Custom_Trip_Form" 
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Trip Request Received! Our experts will call you shortly.");
        // Reset form
        setFormData({
          name: "", email: "", phone: "", destination: "",
          date: "", travelers: "1", message: "", source: "Custom_Trip_Form"
        });
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Bhai, server connect nahi ho raha!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section */}
      <div className="bg-[#1a365d] text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Plan Your Dream Trip</h1>
        <p className="text-cyan-400 text-lg max-w-2xl mx-auto">
          Tell us where you want to go, and we will build the perfect itinerary just for you.
        </p>
      </div>

      <div className="max-w-4xl mx-auto -mt-10 px-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-3">
          
          {/* Left Info Side */}
          <div className="bg-[#00A9C6] p-8 text-white md:col-span-1">
            <h3 className="text-xl font-bold mb-6">Why Customize?</h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-3">
                <div className="bg-white/20 p-2 rounded-lg"><MapPin size={18}/></div>
                <span>Your choice of destinations & hotels.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-white/20 p-2 rounded-lg"><Calendar size={18}/></div>
                <span>Travel on your own preferred dates.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-white/20 p-2 rounded-lg"><Users size={18}/></div>
                <span>Perfect for families, couples, or friends.</span>
              </li>
            </ul>
          </div>

          {/* Right Form Side */}
          <div className="p-8 md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Full Name</label>
                  <input 
                    type="text" name="name" required value={formData.name}
                    className="w-full border-b-2 border-gray-100 focus:border-[#00A9C6] outline-none py-2 transition-colors text-slate-900"
                    placeholder="John Doe" onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Email Address</label>
                  <input 
                    type="email" name="email" required value={formData.email}
                    className="w-full border-b-2 border-gray-100 focus:border-[#00A9C6] outline-none py-2 transition-colors text-slate-900"
                    placeholder="john@example.com" onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Phone Number</label>
                  <input 
                    type="tel" name="phone" required value={formData.phone}
                    className="w-full border-b-2 border-gray-100 focus:border-[#00A9C6] outline-none py-2 transition-colors text-slate-900"
                    placeholder="+91 00000 00000" onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Destination</label>
                  <input 
                    type="text" name="destination" required value={formData.destination}
                    className="w-full border-b-2 border-gray-100 focus:border-[#00A9C6] outline-none py-2 transition-colors text-slate-900"
                    placeholder="e.g. Bali, Ladakh" onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tentative Date</label>
                  <input 
                    type="date" name="date" required value={formData.date}
                    className="w-full border-b-2 border-gray-100 focus:border-[#00A9C6] outline-none py-2 transition-colors text-slate-900"
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">No. of Travelers</label>
                  <select 
                    name="travelers" value={formData.travelers}
                    className="w-full border-b-2 border-gray-100 focus:border-[#00A9C6] outline-none py-2 transition-colors text-slate-900 bg-transparent"
                    onChange={handleChange}
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons</option>
                    <option value="3-5">3-5 Persons</option>
                    <option value="5+">5+ Persons</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Message (Optional)</label>
                <textarea 
                  name="message" rows="2" value={formData.message}
                  className="w-full border-b-2 border-gray-100 focus:border-[#00A9C6] outline-none py-2 transition-colors resize-none text-slate-900"
                  placeholder="Any specific requirements?" onChange={handleChange}
                ></textarea>
              </div>

              <button 
                type="submit" disabled={loading}
                className={`w-full ${loading ? 'bg-gray-400' : 'bg-[#1a365d] hover:bg-[#254b81]'} text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 mt-4`}
              >
                <Send size={18} />
                {loading ? "Sending..." : "Get A Quote"}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}