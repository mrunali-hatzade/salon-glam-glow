import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "@/components/Image";

const slides = [
  "/images/glam_glow_interior_1.png",
  "/images/hair_styling.png",
  "/images/bridal_makeup.png",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full min-h-[680px] h-[100svh] overflow-hidden flex items-center justify-center bg-black"
    >
      {/* ── Background slideshow ── */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.48, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          >
            <Image
              src={slides[idx]}
              alt="Glam & Glow Beauty Salon"
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/65 via-transparent to-[#0A0A0A]/25" />
      </div>

      {/* ── Ambient glows ── */}
      <div className="absolute top-[35%] left-[15%] w-[320px] h-[320px] bg-[#C5A880]/6 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[25%] right-[15%] w-[280px] h-[280px] bg-[#B76E79]/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="aura-container relative z-10 flex items-center justify-center w-full">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl w-full py-16 md:py-20">

          {/* Eyebrow with flanking rules */}
          <motion.div
            className="flex items-center justify-center gap-3 sm:gap-4 mb-7 w-full"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="w-8 sm:w-12 md:w-16 h-[1px]" style={{ background: "linear-gradient(90deg,transparent,#C5A880)" }} />
            <span className="aura-eyebrow mb-0 text-center">An Elite Sensory Experience</span>
            <div className="w-8 sm:w-12 md:w-16 h-[1px]" style={{ background: "linear-gradient(270deg,transparent,#C5A880)" }} />
          </motion.div>

          {/* H1 */}
          {/* H1 */}
          <h1 className="font-playfair font-bold leading-[1.1] tracking-wide text-white mb-8
                         text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-center w-full">
            <span className="block overflow-hidden pb-1 w-full text-center">
              <motion.span
                className="inline-block text-center font-bold"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              >
                Redefining Your
              </motion.span>
            </span>
            <span className="block overflow-hidden w-full text-center">
              <motion.span
                className="inline-block text-luxury-gradient italic font-bold text-center"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
              >
                Natural Radiance
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            className="text-sm md:text-base text-[#F4EFEA]/68 max-w-2xl font-light tracking-wide leading-relaxed mb-10 text-center mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.05 }}
          >
            Immerse yourself in premium hair coloring, custom styling, and revitalizing wellness treatments, each designed around your natural texture, tone, and pace.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25 }}
          >
            <a href="#booking" className="aura-btn-primary w-full sm:w-auto min-w-[190px]">Reserve Session</a>
            <a href="#services" className="aura-btn-outline w-full sm:w-auto min-w-[190px]">Explore Services</a>
          </motion.div>

        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.button
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 z-20 focus:outline-none"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 1.8 }}
        aria-label="Scroll to About"
      >
        <span className="text-[9px] uppercase tracking-[0.35em] text-white/40 font-light">Scroll</span>
        <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-4 bg-[#C5A880]"
            animate={{ y: [0, 36, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />
        </div>
      </motion.button>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none z-10" />
    </section>
  );
}
