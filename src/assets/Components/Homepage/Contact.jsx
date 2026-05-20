import React, { useState } from 'react';
import { User, Phone, Mail, MessageSquare, Loader2, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Removed API_BASE. Vite proxy handles '/api' automatically.
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: 'Contact_Page' // Optional: helps you track where lead came from
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', email: '', message: '' });
        // Optional: Reset success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert("Server Message: " + (data.message || "Submission failed"));
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      alert("Backend connection failed! Is your server running on port 5000?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-8 px-4 md:py-20 bg-slate-50 min-h-screen flex items-center justify-center">
      <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto shadow-2xl rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-white border border-gray-100">
        
        {/* Left Side: Branding */}
        <div className="w-full md:w-1/2 bg-[#00bcd4] flex items-center justify-center p-8 md:p-16 relative min-h-[300px] md:min-h-full">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
          
          <div className="relative z-10 w-full max-w-sm text-center">
              <img 
                src="https://img.freepik.com/free-vector/flat-design-illustration-customer-support_23-2148887720.jpg" 
                alt="Support Illustration" 
                className="w-full h-auto rounded-3xl mix-blend-multiply opacity-90 transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md px-6 py-2 md:px-10 md:py-4 rounded-2xl border border-white/30 shadow-2xl whitespace-nowrap">
                  <span className="text-white font-black tracking-[0.2em] text-lg md:text-2xl uppercase">WANDERON</span>
              </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 flex flex-col bg-white">
          {submitted ? (
            <div className="flex-grow flex flex-col items-center justify-center p-8 md:p-12 text-center animate-in fade-in zoom-in duration-500 min-h-[500px]">
              <div className="w-20 h-20 md:w-28 md:h-28 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="text-green-500" size={40} />
              </div>
              <h2 className="text-2xl md:text-4xl font-black text-gray-800 mb-3">Request Received!</h2>
              <p className="text-gray-500 text-base md:text-xl max-w-xs mx-auto">Our travel experts will call you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-8 text-[#00bcd4] font-bold hover:text-[#008ba3] transition-colors underline-offset-4 hover:underline">
                Send another request
              </button>
            </div>
          ) : (
            <>
              <div className="bg-[#e0f7fa]/50 p-8 md:p-12 border-b border-cyan-100">
                <h3 className="text-[#00bcd4] font-bold text-xs md:text-sm uppercase tracking-[0.3em] mb-2">Wanderlust Calling?</h3>
                <h2 className="text-2xl md:text-4xl font-black text-gray-800 leading-tight">Allow Us to Call You Back!</h2>
              </div>

              <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-5 md:space-y-7 flex-grow">
                {/* Name */}
                <div className="relative group">
                  <label className="absolute -top-2 left-4 bg-white px-2 text-[10px] md:text-xs font-black text-gray-400 uppercase z-10 group-focus-within:text-[#00bcd4] transition-colors">Full Name</label>
                  <div className="flex items-center border-2 border-gray-100 rounded-xl md:rounded-2xl px-4 py-3 md:py-4 focus-within:border-[#00bcd4] focus-within:ring-4 focus-within:ring-cyan-50 transition-all bg-gray-50/50">
                    <User className="text-gray-400 mr-3 shrink-0" size={18} />
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Smith" className="w-full bg-transparent outline-none text-gray-700 font-semibold placeholder:text-gray-300" />
                  </div>
                </div>

                {/* Phone */}
                <div className="relative group">
                  <label className="absolute -top-2 left-4 bg-white px-2 text-[10px] md:text-xs font-black text-gray-400 uppercase z-10 group-focus-within:text-[#00bcd4] transition-colors">Phone Number</label>
                  <div className="flex items-center border-2 border-gray-100 rounded-xl md:rounded-2xl px-4 py-3 md:py-4 focus-within:border-[#00bcd4] focus-within:ring-4 focus-within:ring-cyan-50 transition-all bg-gray-50/50">
                    <Phone className="text-gray-400 mr-3 shrink-0" size={18} />
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" className="w-full bg-transparent outline-none text-gray-700 font-semibold placeholder:text-gray-300" />
                  </div>
                </div>

                {/* Email */}
                <div className="relative group">
                  <label className="absolute -top-2 left-4 bg-white px-2 text-[10px] md:text-xs font-black text-gray-400 uppercase z-10 group-focus-within:text-[#00bcd4] transition-colors">Email Address</label>
                  <div className="flex items-center border-2 border-gray-100 rounded-xl md:rounded-2xl px-4 py-3 md:py-4 focus-within:border-[#00bcd4] focus-within:ring-4 focus-within:ring-cyan-50 transition-all bg-gray-50/50">
                    <Mail className="text-gray-400 mr-3 shrink-0" size={18} />
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@wanderon.in" className="w-full bg-transparent outline-none text-gray-700 font-semibold placeholder:text-gray-300" />
                  </div>
                </div>

                {/* Message */}
                <div className="relative group">
                  <label className="absolute -top-2 left-4 bg-white px-2 text-[10px] md:text-xs font-black text-gray-400 uppercase z-10 group-focus-within:text-[#00bcd4] transition-colors">Your Requirements</label>
                  <div className="flex items-start border-2 border-gray-100 rounded-xl md:rounded-2xl px-4 py-3 md:py-4 focus-within:border-[#00bcd4] focus-within:ring-4 focus-within:ring-cyan-50 transition-all bg-gray-50/50">
                    <MessageSquare className="text-gray-400 mr-3 mt-1 shrink-0" size={18} />
                    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your dream destination..." rows="2" className="w-full bg-transparent outline-none text-gray-700 font-semibold placeholder:text-gray-300 resize-none"></textarea>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    disabled={loading} 
                    type="submit"
                    className="w-full bg-[#ffeb3b] hover:bg-[#fdd835] disabled:bg-gray-200 text-gray-900 font-black py-4 md:py-6 rounded-xl md:rounded-2xl text-base md:text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase tracking-wider"
                  >
                    {loading ? <><Loader2 className="animate-spin" size={24} /> Submitting...</> : "Confirm Callback"}
                  </button>
                  <p className="text-center text-[10px] md:text-xs text-gray-400 mt-4 font-medium uppercase tracking-tighter">By clicking, you agree to our travel policy.</p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;