import React, { useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import confetti from 'canvas-confetti';
import { HiOutlineShieldCheck, HiOutlineLockClosed, HiOutlineCreditCard, HiOutlineDownload } from 'react-icons/hi';

const PaymentsPage = () => {
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  const tripData = { 
    title: "Himalayan Highland Trek", 
    price: 147500,
    location: "Leh, Ladakh",
    date: "June 15, 2026"
  };

  // --- FIX: Proxy use karne ke liye base empty rakhein ya hatayein ---
  // Agar vite.config.js mein proxy hai, toh sirf path likhein
  const API_PATH = '/api'; 

  const handleRazorpayPayment = async () => {
    if (!userName.trim()) return alert("Please enter traveler name!");
    setLoading(true);

    try {
      // 1. Order create karein (Using relative path for Proxy)
      const orderRes = await fetch(`${API_PATH}/razorpay/create-order`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json' 
        },
        body: JSON.stringify({ amount: tripData.price })
      });

      if (!orderRes.ok) throw new Error("Backend not responding");
      const orderData = await orderRes.json();

      // 2. Razorpay Modal kholiye
      const options = {
        key: "rzp_test_So0tf2lkj0zkTH", 
        amount: orderData.order.amount,
        currency: "INR",
        name: "WanderOn",
        order_id: orderData.order.id,
        handler: async (response) => {
          // 3. Payment verify aur booking save karein
          const saveRes = await fetch(`${API_PATH}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              tripTitle: tripData.title,
              amount: tripData.price,
              cardholderName: userName,
              razorpayPaymentId: response.razorpay_payment_id
            })
          });
          const saveData = await saveRes.json();
          setBookingId(saveData.data?._id || "WDRN-" + Date.now());
          confetti({ particleCount: 150, spread: 70 });
        },
        modal: { ondismiss: () => setLoading(false) },
        prefill: { name: userName },
        theme: { color: "#0F172A" }
      };
      new window.Razorpay(options).open();
    } catch (err) {
      // Agar proxy fail ho, toh backup ke liye full IP alert mein dikhayein
      console.error(err);
      alert("Connection Error. Laptop IP check karein (172.20.10.8) aur ensure karein Backend port 5000 par live hai.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center font-sans">
      {!bookingId ? (
        <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <HiOutlineCreditCard className="text-blue-600"/> WanderOn Pay
          </h2>
          <div className="bg-slate-900 text-white p-4 rounded-2xl mb-6">
            <p className="text-xs text-slate-400">TRIP COST</p>
            <p className="text-2xl font-bold">₹{tripData.price.toLocaleString()}</p>
          </div>
          <input 
            type="text" 
            placeholder="Traveler Full Name" 
            className="w-full border-2 p-4 rounded-xl mb-4 outline-none focus:border-blue-500"
            onChange={(e) => setUserName(e.target.value)}
          />
          <button 
            onClick={handleRazorpayPayment} 
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:bg-slate-400"
          >
            {loading ? "Connecting..." : "Proceed to Payment"} <HiOutlineLockClosed/>
          </button>
        </div>
      ) : (
        <div className="text-center bg-white p-10 rounded-3xl shadow-xl">
          <HiOutlineShieldCheck size={60} className="text-green-500 mx-auto mb-4"/>
          <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-blue-600 font-mono font-bold mb-6">{bookingId}</p>
          <button className="bg-slate-900 text-white px-8 py-3 rounded-xl flex items-center gap-2 mx-auto">
            <HiOutlineDownload/> Download Ticket
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentsPage;