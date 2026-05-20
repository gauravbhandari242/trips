import React, { useState } from "react";
import { FaWhatsapp, FaPhone, FaArrowUp, FaPlus, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

function FloatingContact() {
  const [open, setOpen] = useState(false);
  const phone = "918595650016";
  const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hi WanderOn! I'm planning a trip and need some help."
  )}`;

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpen(false);
  };

  const actions = [
    { 
      id: 1, 
      icon: <FaArrowUp />, 
      color: "bg-gray-800", 
      onClick: scrollTop, 
      label: "Scroll Top" 
    },
    { 
      id: 2, 
      icon: <FaPhone />, 
      color: "bg-[#007aff]", 
      href: `tel:+${phone}`, 
      label: "Call Us" 
    },
    { 
      id: 3, 
      icon: <FaWhatsapp />, 
      color: "bg-[#25D366]", 
      href: whatsappURL, 
      label: "WhatsApp" 
    },
  ];

  return (
    /* Responsive position: bottom-4 on mobile, bottom-6 on desktop */
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 flex flex-col items-end gap-3 md:gap-4 z-[9999]">
      
      <AnimatePresence>
        {open && (
          <div className="flex flex-col items-end gap-2 md:gap-3 mb-1 md:mb-2">
            {actions.map((action, index) => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 group"
              >
                {/* Hide label on very small screens, show on desktop hover */}
                <span className="hidden md:block bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {action.label}
                </span>

                {action.href ? (
                  <a
                    href={action.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${action.color} text-white p-3.5 md:p-4 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-90`}
                  >
                    <span className="text-sm md:text-base">{action.icon}</span>
                  </a>
                ) : (
                  <button
                    onClick={action.onClick}
                    className={`${action.color} text-white p-3.5 md:p-4 rounded-full shadow-lg hover:scale-110 transition-transform active:scale-90`}
                  >
                    <span className="text-sm md:text-base">{action.icon}</span>
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button: Smaller on mobile (p-4), bigger on desktop (p-5) */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.9 }}
        className={`${
          open ? "bg-red-500" : "bg-[#00A9C6]"
        } text-white p-3 md:p-5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex items-center justify-center transition-colors duration-300 relative`}
      >
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          className="text-lg md:text-xl"
        >
          {open ? <FaTimes /> : <FaPlus />}
        </motion.div>

        {/* Pulse Effect */}
        {!open && (
          <span className="absolute inset-0 rounded-full  bg-[#00A9C6] animate-ping opacity-25"></span>
        )}
      </motion.button>
    </div>
  );
}

export default FloatingContact;