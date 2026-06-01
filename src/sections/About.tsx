import { useEffect, useState, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import Image from "@/components/Image";
import SectionDivider from "@/components/SectionDivider";

/* ── Animated counter ─────────────────────────────────────── */
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    let n = 0;
    const step = value / (2000 / 30);
    const t = setInterval(() => {
      n += step;
      if (n >= value) { clearInterval(t); setCount(value); }
      else setCount(Math.floor(n));
    }, 30);
    return () => clearInterval(t);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-playfair text-4xl md:text-5xl font-normal text-[#1A1410]">
      {count}{suffix}
    </span>
  );
}

/* ── Section ──────────────────────────────────────────────── */
export default function About() {
  const ref      = useRef(null);
  const inView   = useInView(ref, { once: true, margin: "-80px" });
  const controls = useAnimation();

  useEffect(() => { if (inView) controls.start("visible"); }, [inView, controls]);

  const fromLeft = {
    hidden:  { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
    },
  };
  const fromRight = {
    hidden:  { opacity: 0, scale: 0.94, clipPath: "inset(12% 12% 12% 12% round 0px)" },
    visible: { 
      opacity: 1, 
      scale: 1, 
      clipPath: "inset(0% 0% 0% 0% round 0px)", 
      transition: { duration: 1.25, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.15 } 
    },
  };

  return (
    <section id="about" className="aura-section aura-section-light border-t border-[#C5A880]/15">
      {/* Ambient glows */}
      <div className="absolute top-[15%] right-[5%] w-80 h-80 bg-[#B76E79]/4 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-72 h-72 bg-[#C5A880]/4 rounded-full blur-[110px] pointer-events-none" />

      <div ref={ref} className="aura-container relative z-10">

        {/* Section label */}
        <SectionDivider variant="label" index="02" label="About" className="mb-12 md:mb-14" />

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-center">

          {/* LEFT — copy */}
          <motion.div
            className="flex flex-col"
            variants={fromLeft}
            initial="hidden"
            animate={controls}
          >
            <h2 className="font-playfair aura-section-title font-extralight text-[#1A1410] mb-6 max-w-2xl">
              Where Couture Artistry Meets{" "}
              <span className="italic font-normal text-luxury-gradient">
                Bespoke Wellness
              </span>
            </h2>

            {/* Tick */}
            <SectionDivider variant="tick" className="items-start mb-6" />

            <div className="space-y-5 text-sm md:text-base text-[#5C554F] font-light leading-relaxed max-w-xl mb-10">
              <p>
                Founded in 2012, Glam & Glow was conceived as a high-end sensory atelier, a space where modern beauty trends are blended with holistic rejuvenation. We believe self-care should feel intentional, personal, and beautifully paced.
              </p>
              <p>
                Our master stylists and therapists bring editorial craft, advanced skin knowledge, and calm hospitality into every appointment. From architectural hair geometry to personalized botanical facials, each service is tailored to your natural features and lifestyle.
              </p>
            </div>

            {/* Stats */}
            <div className="pt-8 border-t border-black/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
              {[
                { n: 15, s: "+",  label: "Years of Mastery" },
                { n: 12, s: "k+", label: "Happy Clients"    },
                { n: 18, s: "+",  label: "Design Awards"    },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-2 text-center sm:text-left sm:px-6 ${
                    i === 0 ? "sm:pl-0" : "sm:border-l border-black/[0.07]"
                  }`}
                >
                  <Counter value={stat.n} suffix={stat.s} />
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#C5A880] font-light leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — floating image composition */}
          <motion.div
            className="relative w-full"
            style={{ height: "clamp(360px, 58vw, 540px)" }}
            variants={fromRight}
            initial="hidden"
            animate={controls}
          >
            {/* Main card */}
            <div className="absolute top-0 right-0 w-[75%] h-[75%] overflow-hidden border border-[#E8D9C5]/30 shadow-2xl">
              <Image
                src="/images/spa_wellness.png"
                alt="Luxury Spa Treatment"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/5" />
            </div>

            {/* Overlapping card */}
            <div className="absolute bottom-0 left-0 w-[52%] h-[56%] overflow-hidden border border-[#E8D9C5]/30 shadow-2xl z-10">
              <Image
                src="/images/glam_glow_interior_2.png"
                alt="Glam & Glow Styling Studio"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/5" />
            </div>

            {/* Corner accent */}
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border-l border-b border-[#C5A880]/25 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
