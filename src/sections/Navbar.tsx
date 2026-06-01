import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home",      href: "#home" },
  { name: "About",     href: "#about" },
  { name: "Services",  href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Stylists",  href: "#team" },
  { name: "Contact",   href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Main bar ── */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/[0.06] py-4"
            : "bg-transparent py-6"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        {/* ── Navbar container uses the global .aura-container ── */}
        <div className="aura-container flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="group flex flex-col leading-none shrink-0">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className="font-playfair text-lg md:text-xl tracking-[0.14em] font-extralight uppercase shimmer-text select-none">
                GLAM
              </span>
              <span className="font-playfair italic font-medium text-lg md:text-xl text-[#B76E79] select-none group-hover:rotate-12 transition-transform duration-500 inline-block">
                &
              </span>
              <span className="font-playfair text-lg md:text-xl tracking-[0.14em] font-extralight uppercase shimmer-text select-none">
                GLOW
              </span>
            </div>
            <span className="text-[6px] uppercase tracking-[0.25em] text-[#C5A880] opacity-70 font-light -mt-0.5 transition-all duration-500 group-hover:tracking-[0.29em]">
              BEAUTY SALON & MAKEUP STUDIO
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-10 xl:gap-14" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative group text-[10px] uppercase tracking-[0.3em] text-white/50 hover:text-white font-light transition-colors duration-300 py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#C5A880] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-5">
            <a
              href="#booking"
              className="hidden sm:inline-flex aura-btn-outline py-2.5 px-7 text-[10px]"
            >
              Reserve Session
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-white hover:text-[#C5A880] transition-colors focus:outline-none"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </motion.header>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[998] bg-[#0A0A0A]/98 lg:hidden flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* Logo in overlay */}
            <div className="flex flex-col items-center mb-4">
              <div className="flex items-center gap-1.5">
                <span className="font-playfair text-xl tracking-[0.15em] font-extralight uppercase shimmer-text">GLAM</span>
                <span className="font-playfair italic font-normal text-xl text-[#B76E79]">&</span>
                <span className="font-playfair text-xl tracking-[0.15em] font-extralight uppercase shimmer-text">GLOW</span>
              </div>
              <span className="text-[7px] uppercase tracking-[0.3em] text-[#C5A880] font-light">BEAUTY SALON & MAKEUP STUDIO</span>
            </div>

            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm uppercase tracking-[0.3em] text-white/65 hover:text-white font-light transition-colors"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
              >
                {link.name}
              </motion.a>
            ))}

            <motion.a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="mt-4 aura-btn-outline py-3 px-12"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.42, duration: 0.35 }}
            >
              Reserve Session
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
