import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube, FaWhatsapp
} from "react-icons/fa";
import {
  HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker
} from "react-icons/hi";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Subscribing..." });

    try {
      // ✅ Using relative path triggers the Vite Proxy correctly
      // This avoids the 'ERR_SSL_PROTOCOL_ERROR' caused by calling https on an http server
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      // Check if response is actually JSON to avoid "Unexpected token <" error
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Server did not return JSON. Check if backend route exists!");
      }

      const data = await response.json();

      if (data.success) {
        setStatus({ type: "success", message: "Shukriya! You're subscribed. ❤️" });
        setEmail(""); 
      } else {
        setStatus({ type: "error", message: data.message || "Something went wrong." });
      }
    } catch (err) {
      console.error("Newsletter Connection Error:", err);
      setStatus({ type: "error", message: "Could not reach server. Check backend!" });
    }

    setTimeout(() => setStatus({ type: "", message: "" }), 5000);
  };

  const socialLinks = [
    { Icon: FaFacebookF, color: "hover:bg-[#3b5998]", path: "https://facebook.com" },
    { Icon: FaInstagram, color: "hover:bg-[#e1306c]", path: "https://instagram.com" },
    { Icon: FaTwitter, color: "hover:bg-[#1da1f2]", path: "https://twitter.com" },
    { Icon: FaLinkedinIn, color: "hover:bg-[#0077b5]", path: "https://linkedin.com" },
    { Icon: FaYoutube, color: "hover:bg-[#ff0000]", path: "https://youtube.com" },
    { Icon: FaWhatsapp, color: "hover:bg-[#25d366]", path: "https://wa.me/918887776665" },
  ];

  const quickLinks = [
    { name: "Upcoming Trips", path: "/upcoming" },
    { name: "International Tours", path: "/international" },
    { name: "Weekend Getaways", path: "/weekendGetawaysPage" },
    { name: "Customized Trips", path: "/customized" },
    { name: "About Us", path: "/aboutUs" },
  ];

  return (
    <footer className="bg-[#1a365d] text-white pt-12 md:pt-16 pb-8 px-6 md:px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 border-b border-white/10 pb-12">

        {/* Column 1: Brand & Socials */}
        <div className="space-y-6 text-center md:text-left flex flex-col items-center md:items-start">
          <Link to="/" className="text-2xl font-bold italic uppercase tracking-tighter">
            WANDER<span className="text-[#00bcd4]">ON</span>
          </Link>
          <div className="space-y-4 w-full">
            <h3 className="text-sm font-bold uppercase tracking-wider border-b border-[#ffeb3b] w-fit pb-1 mx-auto md:mx-0">
              Follow Our Journey
            </h3>
            <div className="flex gap-3 justify-center md:justify-start">
              {socialLinks.map((item, i) => (
                <a
                  key={i}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 flex items-center justify-center rounded-full bg-white/10 transition-all duration-300 ${item.color}`}
                >
                  <item.Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="font-bold mb-5 md:mb-6 text-[#00bcd4] uppercase text-sm tracking-widest">Quick Links</h3>
          <ul className="text-gray-400 text-sm space-y-3">
            {quickLinks.map((link, i) => (
              <li key={i}>
                <Link to={link.path} className="hover:text-white transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="text-center md:text-left">
          <h3 className="font-bold mb-5 md:mb-6 text-[#00bcd4] uppercase text-sm tracking-widest">Contact Info</h3>
          <ul className="text-gray-400 text-sm space-y-4 flex flex-col items-center md:items-start">
            <li className="flex items-start gap-3 hover:text-white transition-colors">
              <HiOutlineLocationMarker className="text-[#00bcd4] mt-1 flex-shrink-0" size={18} />
              <span>Sector 63, Noida, UP, India</span>
            </li>
            <li className="flex items-center gap-3 hover:text-white transition-colors">
              <HiOutlinePhone className="text-[#00bcd4] flex-shrink-0" size={18} />
              <a href="tel:+918887776665">+91 8887776665</a>
            </li>
            <li className="flex items-center gap-3 hover:text-white transition-colors">
              <HiOutlineMail className="text-[#00bcd4] flex-shrink-0" size={18} />
              <a href="mailto:hello@wanderon.com">hello@wanderon.com</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="text-center md:text-left">
          <h3 className="font-bold mb-5 md:mb-6 text-[#00bcd4] uppercase text-sm tracking-widest">Newsletter</h3>
          <p className="text-gray-400 text-xs mb-4">Get travel updates & offers.</p>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-2 max-w-sm mx-auto md:mx-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/10 p-3 rounded-lg text-sm outline-none border border-white/10 focus:border-[#00bcd4] text-white"
              placeholder="Email Address"
            />
            <button
              type="submit"
              disabled={status.type === "loading"}
              className={`bg-[#00bcd4] hover:bg-[#0097a7] p-3 rounded-lg font-bold text-sm transition-all active:scale-95 disabled:opacity-50`}
            >
              {status.type === "loading" ? "Subscribing..." : "Subscribe Now"}
            </button>

            {status.message && (
              <p className={`text-[11px] mt-2 font-medium px-1 ${
                status.type === "success" ? "text-green-400" : 
                status.type === "error" ? "text-red-400" : "text-yellow-400"
              }`}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>

      <p className="text-center text-gray-500 text-[11px] mt-8 px-4">
        © 2026 WanderOn Travel Community. Crafted with ❤️ for Travelers.
      </p>
    </footer>
  );
};

export default Footer;