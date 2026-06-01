import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MessageSquare, Phone } from "lucide-react";

export default function ConciergeDock() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show dock after scrolling past the Hero fold (350px+)
      if (window.scrollY > 350) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, x: "-50%", opacity: 0 }}
          animate={{ y: 0, x: "-50%", opacity: 1 }}
          exit={{ y: 80, x: "-50%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 30 }}
          className="fixed bottom-6 left-1/2 z-[998] w-[90%] sm:w-auto max-w-lg shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/[0.08] bg-[#0A0A0B]/80 backdrop-blur-xl rounded-full px-5 py-3 flex items-center justify-between sm:justify-start gap-4 sm:gap-6"
        >
          {/* Brand Tag (Desktop) */}
          <span className="hidden sm:inline-block font-playfair text-[10px] tracking-[0.25em] text-[#C5A880] uppercase border-r border-white/10 pr-5 select-none leading-none">
            Glam & Glow
          </span>

          {/* Quick Actions */}
          <div className="flex items-center justify-between sm:justify-start w-full sm:w-auto gap-2 sm:gap-4">
            
            {/* Book Now Button */}
            <a
              href="#booking"
              onClick={scrollToBooking}
              className="flex items-center gap-2 px-4 py-2 bg-white text-[#0A0A0A] hover:bg-[#C5A880] hover:text-white transition-all duration-300 rounded-full text-[9px] uppercase tracking-[0.16em] font-semibold"
            >
              <Calendar className="w-3 h-3" />
              <span>Book Session</span>
            </a>

            {/* WhatsApp live chat */}
            <a
              href="https://wa.me/12125550190?text=Hello%20Glam%20%26%20Glow,%20I%20would%20like%20to%20inquire%20about%20a%20salon%20session."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-2.5 bg-white/[0.04] border border-white/10 hover:border-[#C5A880]/40 text-white hover:text-[#C5A880] transition-colors rounded-full"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>

            {/* Call Studio */}
            <a
              href="tel:+12125550190"
              className="flex items-center justify-center p-2.5 bg-white/[0.04] border border-white/10 hover:border-[#C5A880]/40 text-white hover:text-[#C5A880] transition-colors rounded-full"
              title="Call Studio Concierge"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
