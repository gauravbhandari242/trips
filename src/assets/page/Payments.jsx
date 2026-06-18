import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, ShieldCheck, Plus, Minus, ChevronRight, 
  Info, Sparkles, CheckCircle2, ShieldAlert, Award, FileText,
  User, Mail, Phone, Calendar, ArrowLeft, Landmark, QrCode,
  Percent, Lock, Shield, Eye, EyeOff
} from "lucide-react";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const PaymentsPage = () => {
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState("Methods");
  const [paymentMethod, setPaymentMethod] = useState("card"); // card, upi, netbanking
  const [travelers, setTravelers] = useState(1);
  const [loading, setLoading] = useState(false);
  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState("");
  const [successPayment, setSuccessPayment] = useState(false);
  
  // Promo code feature
  const [promoCode, setPromoCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percentage
  const [promoApplied, setPromoApplied] = useState(false);

  // Card Interactive States
  const [cardFocused, setCardFocused] = useState(false); // for flipping the card
  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: ""
  });

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    travelerNames: [""]
  });

  // Fetch Trips
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await fetch(`${API_URL}/api/trips`);
        const data = await res.json();
        if (data.success && data.data && data.data.length > 0) {
          setTrips(data.data);
          setSelectedTripId(data.data[0]._id);
        } else {
          setTrips(fallbackTrips);
          setSelectedTripId(fallbackTrips[0]._id);
        }
      } catch (err) {
        setTrips(fallbackTrips);
        setSelectedTripId(fallbackTrips[0]._id);
      }
    };
    fetchTrips();
  }, []);

  const fallbackTrips = useMemo(() => [
    { _id: "goa-beach-party", title: "Goa Beach Party", price: 12000, location: "Goa", category: "Weekend" },
    { _id: "leh-ladakh", title: "Leh Ladakh Adventure", price: 25000, location: "Ladakh", category: "Weekend" },
    { _id: "kashmir-summer", title: "Kashmir Summer Escape", price: 18500, location: "Kashmir", category: "Weekend" },
    { _id: "europe-odyssey", title: "Europe Grand Odyssey", price: 147500, location: "Europe", category: "International" }
  ], []);

  const selectedTrip = useMemo(() => {
    return trips.find(t => t._id === selectedTripId) || null;
  }, [trips, selectedTripId]);

  const basePrice = useMemo(() => {
    return selectedTrip ? Number(selectedTrip.price) : 15000;
  }, [selectedTrip]);

  const subtotal = useMemo(() => basePrice * travelers, [basePrice, travelers]);
  const discountAmount = useMemo(() => Math.round(subtotal * (appliedDiscount / 100)), [subtotal, appliedDiscount]);
  const gst = useMemo(() => Math.round((subtotal - discountAmount) * 0.05), [subtotal, discountAmount]);
  const total = useMemo(() => subtotal - discountAmount + gst, [subtotal, discountAmount, gst]);

  // Handle travelers name lists dynamically
  useEffect(() => {
    setFormData(prev => {
      const names = [...prev.travelerNames];
      if (names.length < travelers) {
        while (names.length < travelers) names.push("");
      } else if (names.length > travelers) {
        names.splice(travelers);
      }
      return { ...prev, travelerNames: names };
    });
  }, [travelers]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCardInputChange = (e) => {
    let { name, value } = e.target;
    if (name === "number") {
      value = value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19);
    } else if (name === "expiry") {
      value = value.replace(/\//g, '').replace(/(\d{2})/g, '$1/').trim().slice(0, 5);
      if (value.endsWith("/")) value = value.slice(0, -1);
    } else if (name === "cvv") {
      value = value.replace(/\D/g, '').slice(0, 3);
    }
    setCardData({ ...cardData, [name]: value });
  };

  const handleTravelerNameChange = (index, value) => {
    const updatedNames = [...formData.travelerNames];
    updatedNames[index] = value;
    setFormData({ ...formData, travelerNames: updatedNames });
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "WANDER20") {
      setAppliedDiscount(20);
      setPromoApplied(true);
      toast.success("Promo code WANDER20 applied! 20% discount granted.");
    } else if (promoCode.trim().toUpperCase() === "FIRST5") {
      setAppliedDiscount(5);
      setPromoApplied(true);
      toast.success("Promo code FIRST5 applied! 5% discount granted.");
    } else {
      toast.error("Invalid promo code!");
    }
  };

  const validateStep1 = () => {
    if (!formData.fullName.trim()) return toast.error("Full Name is required");
    if (!formData.email.trim() || !formData.email.includes("@")) return toast.error("Please enter a valid email");
    if (!formData.phone.trim() || formData.phone.length < 8) return toast.error("Please enter a valid phone number");
    if (!selectedTripId) return toast.error("Please select an expedition");
    setStep(2);
  };

  const validateStep2 = () => {
    if (!formData.travelDate) return toast.error("Please pick a departure date");
    const missingNames = formData.travelerNames.some((name, i) => i > 0 && !name.trim());
    if (missingNames) return toast.error("Please enter passenger names");
    setStep(3);
  };

  const handleConfirmPayment = async () => {
    if (paymentMethod === "card") {
      if (cardData.number.length < 19) return toast.error("Please enter a valid 16-digit card number");
      if (cardData.expiry.length < 5) return toast.error("Please enter valid card expiry (MM/YY)");
      if (cardData.cvv.length < 3) return toast.error("Please enter a valid CVV");
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          travelDate: formData.travelDate,
          tripName: selectedTrip ? selectedTrip.title : "Adventure Trip",
          tripPrice: total,
          tripLocation: selectedTrip ? selectedTrip.location : "Predefined",
          message: `Group Booking of ${travelers} travelers. Names: ${formData.travelerNames.join(", ")}`
        })
      });
      const result = await res.json();
      if (result.success) {
        setSuccessPayment(true);
        toast.success("✨ payment confirmed successfully!");
      } else {
        toast.error("Transaction declined by gateway.");
      }
    } catch {
      toast.error("Payment authorization failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060a12] text-white p-4 md:p-10 font-sans relative overflow-hidden">
      
      {/* Dynamic Visual Glowing Accents */}
      <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 relative z-10">
        
        {/* LEFT COMPONENT */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Header */}
          <div className="flex flex-col gap-2">
            <span className="text-cyan-400 text-xs font-black uppercase tracking-[0.3em] flex items-center gap-1.5">
              <Sparkles size={14} className="animate-spin text-cyan-400" /> SECURE ADVANCED PAYMENTS
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Premium <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">Expedition</span> Checkout
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm">Manage group sizes, apply promotional codes, and complete payments instantly.</p>
          </div>

          {/* MAIN FORM PANEL */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative">
            
            <AnimatePresence mode="wait">
              {successPayment ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 space-y-6">
                  <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                    <CheckCircle2 size={44} className="animate-bounce" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white">Booking Confirmed!</h2>
                    <p className="text-slate-400 text-xs mt-2 max-w-md mx-auto leading-relaxed">
                      Your payment of <span className="text-cyan-400 font-bold">₹{total.toLocaleString('en-IN')}</span> has been processed successfully. An email receipt with ticket vouchers has been dispatched.
                    </p>
                  </div>
                  <div className="bg-slate-950/75 border border-slate-800 rounded-2xl p-5 max-w-sm mx-auto text-left space-y-2.5">
                    <div className="flex justify-between text-xs"><span className="text-slate-500">Lead Passenger:</span><span className="font-bold text-white">{formData.fullName}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-slate-500">Tour Package:</span><span className="font-bold text-white">{selectedTrip?.title}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-slate-500">Departure:</span><span className="font-bold text-white">{formData.travelDate}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-slate-500">Charged Amount:</span><span className="font-black text-cyan-400">₹{total.toLocaleString('en-IN')}</span></div>
                  </div>
                  <button onClick={() => { setSuccessPayment(false); setStep(1); setTravelers(1); setPromoApplied(false); setAppliedDiscount(0); }} 
                    className="px-6 py-3 bg-[#00bcd4] hover:bg-[#00acc1] text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-95">
                    Book Another Adventure
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {/* STEPPER BAR */}
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
                    {[
                      { stepNo: 1, label: "Lead Passenger" },
                      { stepNo: 2, label: "Traveler Details" },
                      { stepNo: 3, label: "Secure Payment" }
                    ].map((s, i) => (
                      <div key={s.stepNo} className="flex items-center gap-2 md:gap-3 flex-shrink-0 flex-1 last:flex-none">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border transition-all ${
                          step >= s.stepNo ? "bg-[#00bcd4] border-[#00bcd4] text-white" : "border-slate-800 text-slate-500 bg-slate-950/40"
                        }`}>
                          {step > s.stepNo ? <CheckCircle2 size={14} /> : s.stepNo}
                        </div>
                        <span className={`text-xs font-black tracking-wider ${step >= s.stepNo ? "text-white" : "text-slate-500"}`}>{s.label}</span>
                        {i < 2 && <div className={`flex-1 h-[1px] min-w-8 mx-2 ${step > s.stepNo ? "bg-cyan-500/40" : "bg-slate-800/80"}`} />}
                      </div>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                      
                      {/* STEP 1: LEAD INFO */}
                      {step === 1 && (
                        <div className="space-y-5">
                          <div className="bg-slate-950/60 p-4 border border-slate-800/60 rounded-2xl">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Choose Your Destination Page</label>
                            {trips.length > 0 ? (
                              <select 
                                value={selectedTripId} 
                                onChange={e => setSelectedTripId(e.target.value)}
                                className="w-full bg-[#121824] border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 text-white text-xs md:text-sm transition cursor-pointer"
                              >
                                {trips.map(t => (
                                  <option key={t._id} value={t._id} className="bg-slate-900">
                                    📍 {t.title} (₹{Number(t.price).toLocaleString('en-IN')})
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <div className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 text-center text-xs text-slate-500 animate-pulse">
                                Searching destination routes...
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Lead Passenger Name</label>
                              <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                                <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="e.g. Gaurav Bhandari" required
                                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-cyan-500 text-white text-xs md:text-sm placeholder-slate-600 transition" />
                              </div>
                            </div>
                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Email Address</label>
                              <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                                <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="e.g. name@domain.com" required
                                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-cyan-500 text-white text-xs md:text-sm placeholder-slate-600 transition" />
                              </div>
                            </div>
                            <div className="sm:col-span-2">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">10-Digit Mobile Number</label>
                              <div className="relative">
                                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="e.g. +91 9876543210" required
                                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-cyan-500 text-white text-xs md:text-sm placeholder-slate-600 transition" />
                              </div>
                            </div>
                          </div>

                          <div className="pt-2">
                            <button onClick={validateStep1} className="w-full bg-[#00bcd4] hover:bg-[#00acc1] text-white py-3.5 rounded-xl font-black text-xs md:text-sm tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer">
                              Proceed to Group Setup <ChevronRight size={15} />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* STEP 2: TRAVELERS DETAIL */}
                      {step === 2 && (
                        <div className="space-y-5">
                          <div className="bg-slate-950/60 border border-slate-800/80 p-4 rounded-2xl flex items-center justify-between">
                            <div>
                              <h4 className="text-xs font-black text-white uppercase tracking-wider">Group Size (Travelers)</h4>
                              <p className="text-[10px] text-slate-500 mt-0.5">Increment to register additional travelers</p>
                            </div>
                            <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5">
                              <button type="button" onClick={() => setTravelers(Math.max(1, travelers - 1))} className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer">
                                <Minus size={14} />
                              </button>
                              <span className="font-black text-sm text-white w-6 text-center">{travelers}</span>
                              <button type="button" onClick={() => setTravelers(travelers + 1)} className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer">
                                <Plus size={14} />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Pick Departure Date</label>
                              <div className="relative">
                                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                                <input type="date" name="travelDate" value={formData.travelDate} onChange={handleInputChange} required
                                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-cyan-500 text-white text-xs md:text-sm transition" />
                              </div>
                            </div>

                            {/* Dynamic traveler names input list */}
                            <div className="space-y-3.5 pt-2">
                              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Add Traveler Names</h4>
                              {formData.travelerNames.map((name, i) => (
                                <div key={i} className="relative">
                                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                                  <input 
                                    type="text" 
                                    value={name} 
                                    onChange={(e) => handleTravelerNameChange(i, e.target.value)} 
                                    placeholder={i === 0 ? `Lead Traveler Name (e.g. ${formData.fullName || 'Passenger 1'})` : `Passenger ${i + 1} Name`}
                                    required
                                    className="w-full bg-slate-950/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-cyan-500 text-white text-xs md:text-sm placeholder-slate-600 transition" 
                                  />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-3 pt-4">
                            <button onClick={() => setStep(1)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition flex items-center justify-center gap-1.5 cursor-pointer border border-slate-700">
                              <ArrowLeft size={14} /> Back
                            </button>
                            <button onClick={validateStep2} className="flex-1 bg-[#00bcd4] hover:bg-[#00acc1] text-white py-3 rounded-xl font-black text-xs tracking-wider uppercase transition flex items-center justify-center gap-1.5 cursor-pointer">
                              Proceed to Review <ChevronRight size={14} />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* STEP 3: SECURE PAYMENT GATEWAY AND CARD */}
                      {step === 3 && (
                        <div className="space-y-6">
                          
                          {/* Premium Tab Selector for Payment Mode */}
                          <div className="flex gap-2 bg-slate-950/60 border border-slate-800 p-1.5 rounded-2xl">
                            {[
                              { id: "card", icon: <CreditCard size={14} />, label: "Credit/Debit Card" },
                              { id: "upi", icon: <QrCode size={14} />, label: "UPI Scan & Pay" },
                              { id: "netbanking", icon: <Landmark size={14} />, label: "Net Banking" }
                            ].map(method => (
                              <button
                                key={method.id}
                                type="button"
                                onClick={() => setPaymentMethod(method.id)}
                                className={`flex-1 py-2 rounded-xl text-[10px] md:text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                  paymentMethod === method.id ? "bg-[#00bcd4] text-white shadow-md shadow-cyan-500/10" : "text-slate-400 hover:text-slate-200"
                                }`}
                              >
                                {method.icon} {method.label}
                              </button>
                            ))}
                          </div>

                          {/* DYNAMIC DETAILS ACCORDING TO PAYMENT TAB */}
                          <div className="space-y-4">
                            {paymentMethod === "card" && (
                              <div className="space-y-5">
                                {/* Interactive Card Graphics */}
                                <div className="perspective-1000 flex justify-center py-2">
                                  <div className={`relative w-72 h-44 rounded-2xl bg-gradient-to-tr from-cyan-600 via-sky-800 to-indigo-900 p-5 shadow-2xl border border-cyan-400/10 text-white transition-transform duration-500 transform-style-3d ${cardFocused ? "rotate-y-180" : ""}`}>
                                    
                                    {/* Front Side */}
                                    <div className="absolute inset-0 p-5 backface-hidden flex flex-col justify-between">
                                      <div className="flex justify-between items-start">
                                        <div className="w-9 h-7 bg-amber-400/80 rounded-md flex items-center justify-center shrink-0">
                                          <div className="grid grid-cols-2 gap-0.5"><div className="w-1.5 h-1.5 bg-slate-800/20" /><div className="w-1.5 h-1.5 bg-slate-800/20" /></div>
                                        </div>
                                        <span className="text-[10px] font-black tracking-widest text-cyan-300">WANDERON PAY</span>
                                      </div>
                                      
                                      <div className="text-sm sm:text-base font-mono tracking-[0.2em] font-bold text-center py-2">
                                        {cardData.number || "•••• •••• •••• ••••"}
                                      </div>

                                      <div className="flex justify-between items-end">
                                        <div className="min-w-0">
                                          <p className="text-[7px] uppercase tracking-wider text-slate-400 font-bold">Card Holder</p>
                                          <p className="text-[10px] font-bold truncate tracking-wide">{cardData.name.toUpperCase() || (formData.fullName ? formData.fullName.toUpperCase() : "GAURAV BHANDARI")}</p>
                                        </div>
                                        <div>
                                          <p className="text-[7px] uppercase tracking-wider text-slate-400 font-bold">Expiry</p>
                                          <p className="text-[10px] font-bold font-mono">{cardData.expiry || "MM/YY"}</p>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Back Side */}
                                    <div className="absolute inset-0 p-5 backface-hidden rotate-y-180 flex flex-col justify-between bg-gradient-to-bl from-slate-900 to-indigo-950 rounded-2xl">
                                      <div className="w-full h-8 bg-slate-950 absolute left-0 top-4" />
                                      <div className="pt-10 flex justify-end items-center gap-2">
                                        <span className="text-[6px] text-slate-400 font-bold uppercase tracking-wider">Authorized CVV</span>
                                        <div className="bg-white text-slate-900 px-3 py-1.5 font-bold font-mono text-[10px] rounded-lg tracking-widest w-12 text-center">
                                          {cardData.cvv || "•••"}
                                        </div>
                                      </div>
                                      <div className="flex justify-between items-end pt-2 text-[6px] text-slate-500 leading-tight">
                                        <p>Secure system provided by WanderOn gateway encryption.</p>
                                      </div>
                                    </div>

                                  </div>
                                </div>

                                {/* Form Fields for Card details */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950/40 p-4 border border-slate-800 rounded-2xl">
                                  <div className="sm:col-span-2">
                                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">16-Digit Card Number</label>
                                    <input 
                                      type="text" 
                                      name="number" 
                                      value={cardData.number} 
                                      onChange={handleCardInputChange} 
                                      placeholder="4111 2222 3333 4444" 
                                      maxLength="19" 
                                      required
                                      className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-cyan-500 transition font-mono" 
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Expiry Date (MM/YY)</label>
                                    <input 
                                      type="text" 
                                      name="expiry" 
                                      value={cardData.expiry} 
                                      onChange={handleCardInputChange} 
                                      placeholder="MM/YY" 
                                      maxLength="5" 
                                      required
                                      className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-cyan-500 transition font-mono" 
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">CVV / CVC</label>
                                    <input 
                                      type="password" 
                                      name="cvv" 
                                      value={cardData.cvv} 
                                      onChange={handleCardInputChange} 
                                      onFocus={() => setCardFocused(true)}
                                      onBlur={() => setCardFocused(false)}
                                      placeholder="•••" 
                                      maxLength="3" 
                                      required
                                      className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-cyan-500 transition font-mono" 
                                    />
                                  </div>
                                  <div className="sm:col-span-2">
                                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Card Holder Name</label>
                                    <input 
                                      type="text" 
                                      name="name" 
                                      value={cardData.name} 
                                      onChange={handleCardInputChange} 
                                      placeholder="e.g. Gaurav Bhandari" 
                                      required
                                      className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-cyan-500 transition" 
                                    />
                                  </div>
                                </div>
                              </div>
                            )}

                            {paymentMethod === "upi" && (
                              <div className="bg-slate-950/60 border border-slate-800 p-6 rounded-2xl text-center space-y-4">
                                <h4 className="text-xs font-black text-white uppercase tracking-wider">UPI SCAN & PAY</h4>
                                <div className="w-36 h-36 bg-white rounded-xl p-2.5 mx-auto border-2 border-cyan-500/20 shadow-lg flex items-center justify-center">
                                  <QrCode className="text-slate-900 w-full h-full" strokeWidth={1.5} />
                                </div>
                                <div className="space-y-1">
                                  <p className="text-xs font-bold text-white">Scan this QR using PhonePe, GPay or Paytm</p>
                                  <p className="text-[10px] text-slate-500">Real-time payment confirmation within 60 seconds of scan</p>
                                </div>
                                <div className="bg-slate-900/60 rounded-xl p-3 border border-slate-800/80 max-w-xs mx-auto text-xs font-mono font-bold text-cyan-400">
                                  wanderon.pay@icici
                                </div>
                              </div>
                            )}

                            {paymentMethod === "netbanking" && (
                              <div className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl space-y-4">
                                <h4 className="text-xs font-black text-white uppercase tracking-wider">SELECT POPULAR BANK</h4>
                                <div className="grid grid-cols-2 gap-3.5">
                                  {[
                                    { name: "SBI Bank", icon: "🏛️" },
                                    { name: "HDFC Bank", icon: "🏦" },
                                    { name: "ICICI Bank", icon: "💎" },
                                    { name: "AXIS Bank", icon: "🌟" }
                                  ].map((bank, index) => (
                                    <div key={index} className="bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/30 rounded-xl p-3 flex items-center gap-2.5 cursor-pointer transition-all">
                                      <span className="text-lg">{bank.icon}</span>
                                      <span className="text-xs font-bold text-white">{bank.name}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Security Certifications */}
                          <div className="bg-cyan-500/5 border border-cyan-500/10 rounded-2xl p-4 flex items-start gap-3">
                            <Lock className="text-[#00bcd4] shrink-0 mt-0.5" size={16} />
                            <div>
                              <h5 className="text-xs font-black text-white">Authorized SSL Encryption Protocol</h5>
                              <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">Protected by state-of-the-art hashing algorithms. Payment details are never stored on server.</p>
                            </div>
                          </div>

                          <div className="flex gap-3 pt-2">
                            <button onClick={() => setStep(2)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition flex items-center justify-center gap-1.5 cursor-pointer border border-slate-700/50">
                              <ArrowLeft size={14} /> Back
                            </button>
                            <button onClick={handleConfirmPayment} disabled={loading} className="flex-1 bg-[#00bcd4] hover:bg-[#00acc1] text-white py-3 rounded-xl font-black text-xs tracking-widest uppercase transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-lg shadow-cyan-500/20">
                              {loading ? <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Lock size={12} />}
                              {loading ? "Verifying..." : "Pay Now"}
                            </button>
                          </div>
                        </div>
                      )}

                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* POLICIES AND BANK DETAILS */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 backdrop-blur-md">
            <h2 className="font-black text-sm uppercase tracking-wider text-slate-200 flex items-center gap-2 mb-5">
              <ShieldAlert className="text-cyan-400" size={18} /> Booking Policies
            </h2>
            <div className="flex gap-3 border-b border-slate-800 pb-3 text-xs md:text-sm font-bold mb-4">
              {["Methods", "Schedules", "Notes"].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} 
                  className={`pb-1.5 px-1 relative transition-colors cursor-pointer ${
                    activeTab === tab ? "text-cyan-400 font-black" : "text-slate-500 hover:text-slate-300"
                  }`}>
                  {tab}
                  {activeTab === tab && <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400" />}
                </button>
              ))}
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }}>
                {activeTab === "Methods" && (
                  <div className="text-xs md:text-sm p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-2">
                    <div className="flex justify-between items-center"><span className="text-slate-500">Bank Name</span><span className="font-bold text-white">ICICI Bank</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500">Account Number</span><span className="font-mono font-bold text-white text-xs">389005001548</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500">IFSC Code</span><span className="font-mono font-bold text-white text-xs">ICIC0003890</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500">Account Holder</span><span className="font-bold text-white">WanderOn Travel Private Limited</span></div>
                  </div>
                )}
                {activeTab === "Schedules" && (
                  <div className="text-xs md:text-sm p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-2 text-slate-400 leading-relaxed">
                    <p>• <strong>Booking amount:</strong> 25% of final billing to reserve your slots.</p>
                    <p>• <strong>Balance payment:</strong> Outstanding dues must be paid 30 days prior to schedule departure.</p>
                    <p>• <strong>Last-minute bookings:</strong> 100% full payment mandatory upon receipt.</p>
                  </div>
                )}
                {activeTab === "Notes" && (
                  <div className="text-xs md:text-sm p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl space-y-2 text-slate-400 leading-relaxed">
                    <p>• GST is calculated at the statutory rate of 5%.</p>
                    <p>• TCS (Tax Collected at Source) is applicable on international travel packages as per regulations.</p>
                    <p>• Booking deposits are non-refundable in cases of cancellation made less than 15 days before travel.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* RIGHT COLUMN: BILLING SUMMARY CARD */}
        <div className="lg:col-span-4">
          <div className="sticky top-8 bg-slate-900 border border-slate-800 text-white rounded-[2rem] p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col gap-6">
            
            {/* Top Card Glow */}
            <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/10 rounded-bl-full pointer-events-none" />

            <div>
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Total Payable Amount</span>
              <div className="text-3xl md:text-4xl font-black text-white mt-1">₹{total.toLocaleString('en-IN')}</div>
            </div>

            {selectedTrip && (
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 flex gap-3 items-center">
                <img 
                  src={selectedTrip.image || selectedTrip.mainImage || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=200"} 
                  alt={selectedTrip.title} 
                  className="w-14 h-14 object-cover rounded-xl border border-slate-800/60 shrink-0" 
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=200'; }}
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-black text-white truncate">{selectedTrip.title}</h4>
                  <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">📍 {selectedTrip.location}</p>
                  <span className="inline-block mt-1 text-[8px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full font-black uppercase">{selectedTrip.category}</span>
                </div>
              </div>
            )}

            {/* Promo Code Input field */}
            <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-2xl">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Apply Promo Code</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Percent className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" size={12} />
                  <input 
                    type="text" 
                    value={promoCode} 
                    onChange={e => setPromoCode(e.target.value)} 
                    placeholder="Try WANDER20" 
                    disabled={promoApplied}
                    className="w-full h-8 pl-8 pr-2 bg-slate-900 border border-slate-800 rounded-lg text-[10px] text-white font-bold tracking-widest outline-none focus:border-cyan-500 disabled:opacity-50 placeholder:tracking-normal uppercase" 
                  />
                </div>
                <button 
                  type="button" 
                  onClick={handleApplyPromo}
                  disabled={promoApplied}
                  className="px-3 bg-cyan-500 hover:bg-cyan-600 disabled:bg-emerald-500/20 disabled:text-emerald-400 text-slate-900 rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors disabled:border disabled:border-emerald-500/20 cursor-pointer"
                >
                  {promoApplied ? "Applied" : "Apply"}
                </button>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80 text-xs">
              <div className="flex justify-between items-center text-slate-400">
                <span>Base Package Cost</span>
                <span className="font-bold text-white">₹{basePrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>Travelers Count</span>
                <span className="font-bold text-white">x {travelers}</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>Subtotal</span>
                <span className="font-bold text-white">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              
              {appliedDiscount > 0 && (
                <div className="flex justify-between items-center text-emerald-400 font-bold bg-emerald-500/5 px-2 py-1 rounded-lg border border-emerald-500/10">
                  <span className="flex items-center gap-1">🎟️ Promo Discount ({appliedDiscount}%)</span>
                  <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between items-center text-slate-400">
                <span>GST (Statutory 5%)</span>
                <span className="font-bold text-white">₹{gst.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-slate-800 text-sm font-black text-white">
                <span>Net Payable Total</span>
                <span className="text-[#00bcd4] text-base">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Secure Footer text */}
            <div className="pt-2 text-center border-t border-slate-800/80">
              <p className="text-[10px] text-slate-500 flex items-center justify-center gap-1 font-bold">
                <ShieldCheck size={12} className="text-cyan-400 animate-pulse" /> 100% SECURE GATEWAY
              </p>
            </div>
          </div>
        </div>

      </div>
      
    </div>
  );
};

export default PaymentsPage;