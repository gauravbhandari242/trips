import toast from 'react-hot-toast';
import React, { useState } from 'react';
import { User, Phone, Mail, MessageSquare, Loader2, CheckCircle, HelpCircle } from 'lucide-react';

const Contact = () => {
  const [formType, setFormType] = useState('callback'); // 'callback' or 'ticket'
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '', subject: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Sirf phone number ke liye 10 digit limit logic
    if (name === 'phone' && value.length > 10) return;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Phone validation only for callback
    if (formType === 'callback' && formData.phone.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);
    try {
      const endpoint = formType === 'callback' ? '/api/callbacks' : '/api/tickets';
      const bodyData = formType === 'callback' 
        ? { name: formData.name, phone: formData.phone, email: formData.email, message: formData.message }
        : { name: formData.name, email: formData.email, subject: formData.subject, message: formData.message };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData),
      });

      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        toast.success(formType === 'callback' ? "Callback request submitted!" : "Support ticket created successfully!");
        setFormData({ name: '', phone: '', email: '', message: '', subject: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        toast.error("Server Message: " + (data.message || "Submission failed"));
      }
    } catch (err) {
      toast.error("Backend connection failed! Ensure server is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full py-8 px-4 bg-slate-50 min-h-screen flex items-center justify-center">
      <div className="flex flex-col md:flex-row w-full max-w-5xl shadow-2xl rounded-[2rem] overflow-hidden bg-white border border-gray-100">
        
        {/* Left Side: Branding / Illustration */}
        <div className="w-full md:w-1/2 bg-[#00bcd4] flex items-center justify-center p-12">
           <img 
              src="https://img.freepik.com/free-vector/flat-design-illustration-customer-support_23-2148887720.jpg" 
              alt="Support" 
              className="w-full h-auto rounded-3xl"
           />
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          {submitted ? (
             // Success State
             <div className="flex flex-col items-center justify-center h-full text-center">
               <CheckCircle className="text-emerald-500 mb-4" size={64} />
               <h2 className="text-2xl font-black text-gray-800">
                 {formType === 'callback' ? "Request Received!" : "Ticket Created!"}
               </h2>
               <p className="text-gray-500 mt-2">
                 {formType === 'callback' 
                   ? "We will call you back shortly." 
                   : "Our support agents will review your ticket and reply soon."}
               </p>
             </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <h2 className="text-2xl font-black text-gray-800">Contact Helpdesk</h2>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button 
                    type="button" 
                    onClick={() => { setFormType('callback'); setSubmitted(false); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${formType === 'callback' ? 'bg-[#00bcd4] text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                  >
                    Callback
                  </button>
                  <button 
                    type="button" 
                    onClick={() => { setFormType('ticket'); setSubmitted(false); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${formType === 'ticket' ? 'bg-[#00bcd4] text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                  >
                    Raise Ticket
                  </button>
                </div>
              </div>
              
              <p className="text-xs text-slate-400">
                {formType === 'callback' 
                  ? "Need a quick talk? Leave your number and we'll call you back." 
                  : "Have a technical query or feedback? Raise a support ticket directly."}
              </p>
              
              {/* Name */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Name *</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-[#00bcd4]">
                  <User className="text-gray-400 mr-3" size={18} />
                  <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. John Smith" className="w-full bg-transparent outline-none text-slate-900" />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Email Id *</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-[#00bcd4]">
                  <Mail className="text-gray-400 mr-3" size={18} />
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" className="w-full bg-transparent outline-none text-slate-900" />
                </div>
              </div>
              
              {/* Phone (Only for Callback) */}
              {formType === 'callback' && (
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number *</label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-[#00bcd4]">
                    <Phone className="text-gray-400 mr-3" size={18} />
                    <input required type="number" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter your 10 digit number" className="w-full bg-transparent outline-none text-slate-900" />
                  </div>
                </div>
              )}

              {/* Subject (Only for Support Ticket) */}
              {formType === 'ticket' && (
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Subject *</label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 focus-within:border-[#00bcd4]">
                    <HelpCircle className="text-gray-400 mr-3" size={18} />
                    <input required type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="e.g. Payment issue, itinerary details" className="w-full bg-transparent outline-none text-slate-900" />
                  </div>
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Message *</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} placeholder="Explain your query here..." rows="3" className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 outline-none focus:border-[#00bcd4] text-slate-900"></textarea>
              </div>

              <button disabled={loading} type="submit" className="w-full bg-[#00bcd4] hover:bg-[#00acc1] text-white font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer">
                {loading ? <Loader2 className="animate-spin" size={18} /> : null}
                {loading ? "Submitting..." : (formType === 'callback' ? "Request Callback" : "Raise Support Ticket")}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;