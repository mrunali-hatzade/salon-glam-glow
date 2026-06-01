import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const testimonials = [
  {
    id: 1, rating: 5, name: "Genevieve Sterling", role: "Vogue Contributor / Model",
    content: "Glam & Glow is the ultimate sanctuary. The signature Balayage and styling is editorial perfection. Every visit feels like stepping into a high-fashion atelier where detailed care is secondary only to visual excellence.",
  },
  {
    id: 2, rating: 5, name: "Dr. Alistair Vance", role: "Elite Client",
    content: "The attention to detail during the skincare Hydrafacial session was spectacular. The clinical knowledge of the therapists combined with the relaxing, sensory environment is unlike any other salon globally.",
  },
  {
    id: 3, rating: 5, name: "Elena Rostova", role: "Bridal Client",
    content: "They handled my wedding makeup and hair flawlessly. The airbrush application lasted perfectly through 14 hours of celebrations, and the photographic depth under different lighting was stunning.",
  },
];

const slideVariants = {
  enter: (d: number) => ({ x: d > 0 ? 70 : -70, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
  exit:   (d: number) => ({ x: d > 0 ? -70 : 70, opacity: 0, transition: { duration: 0.4, ease: "easeIn" as const } }),
};

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(0);

  useEffect(() => {
    const t = setInterval(() => { setDir(1); setIdx(p => (p + 1) % testimonials.length); }, 8000);
    return () => clearInterval(t);
  }, [idx]);

  const prev = () => { setDir(-1); setIdx(p => (p - 1 + testimonials.length) % testimonials.length); };
  const next = () => { setDir(1);  setIdx(p => (p + 1) % testimonials.length); };
  const t = testimonials[idx];

  return (
    <section id="testimonials" className="aura-section border-t border-[#C5A880]/15">
      <div className="absolute top-[20%] left-[8%] w-72 h-72 bg-[#B76E79]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[8%] w-72 h-72 bg-[#C5A880]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="aura-container relative z-10">

        <SectionDivider variant="label" index="06" label="Testimonials" className="mb-12 md:mb-14" />

        {/* Header */}
        <div className="aura-heading-block mb-12">
          <Quote className="w-7 h-7 text-[#C5A880]/18 mb-6" />
          <h2 className="font-playfair aura-section-title font-extralight text-white mb-4 max-w-3xl">
            Loved By{" "}
            <span className="italic font-normal text-luxury-gradient">Discerning Clients</span>
          </h2>
          <SectionDivider variant="ornament" className="max-w-[200px] w-full mt-4" />
        </div>

        {/* ── Slider — narrow centered column ── */}
        <div className="max-w-3xl mx-auto">
          {/* Quote block */}
          <div className="relative min-h-[240px] sm:min-h-[200px] flex items-center justify-center mb-10">
            <AnimatePresence initial={false} custom={dir} mode="wait">
              <motion.div
                key={idx}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
              >
                {/* Stars */}
                <div className="flex gap-1.5 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.05, type: "spring", stiffness: 260 }}>
                      <Star className="w-3.5 h-3.5 fill-[#C5A880] text-[#C5A880]" />
                    </motion.div>
                  ))}
                </div>

                <SectionDivider variant="tick" className="mb-5" />

                <p className="text-sm md:text-base text-white/62 font-light leading-relaxed italic mb-7 max-w-2xl">
                  "{t.content}"
                </p>

                <SectionDivider variant="gold-line" className="max-w-[70px] w-full mb-5" />

                <span className="text-[10px] uppercase tracking-[0.3em] text-white font-medium block mb-1">{t.name}</span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] font-light">{t.role}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-8">
            <button onClick={prev} className="p-3 bg-white/5 border border-white/10 hover:border-[#C5A880] text-white hover:text-[#C5A880] rounded-full transition-all duration-300 focus:outline-none" aria-label="Previous testimonial">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }}
                  className={`h-[3px] rounded-full transition-all duration-500 focus:outline-none ${i === idx ? "w-8 bg-[#C5A880]" : "w-2.5 bg-white/15"}`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-3 bg-white/5 border border-white/10 hover:border-[#C5A880] text-white hover:text-[#C5A880] rounded-full transition-all duration-300 focus:outline-none" aria-label="Next testimonial">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
