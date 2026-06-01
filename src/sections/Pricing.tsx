import { motion } from "framer-motion";
import { Check, Sparkles, Star, ShieldCheck } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const packages = [
  {
    name: "Atelier Essential",
    price: "₹4,999",
    period: "Per session",
    desc: "Bespoke styling and essential skincare rejuvenation.",
    features: [
      "Precision Master Cut & Style",
      "Signature Blowout & Shine Treatment",
      "Hydra-Cleanse Express Facial",
      "Organic Cuticle Nail Polish Care"
    ],
    highlighted: false,
    icon: <Sparkles className="w-4 h-4 text-[#C5A880]" />
  },
  {
    name: "Red Carpet Glamour",
    price: "₹12,499",
    period: "Per session",
    desc: "Our signature multi-tonal color and full luxury makeover.",
    features: [
      "Signature French Balayage or Foils",
      "Editorial Red Carpet Artistry",
      "Glow & Lift Microcurrent Facial",
      "Organic Japanese Gel Manicure",
      "Aromatherapy Shoulder Massage"
    ],
    highlighted: true,
    icon: <Star className="w-4 h-4 text-[#C5A880]" />
  },
  {
    name: "Ultimate Sanctuary",
    price: "₹19,999",
    period: "Day experience",
    desc: "The ultimate prestige package of structural restoration and spa bliss.",
    features: [
      "Couture Cut + Balayage + Gloss",
      "Glam & Glow Signature Hydrafacial",
      "Sensory Hot Stone Full Massage",
      "Dead Sea Mud Silk Body Wrap",
      "Gel-X Sculpted Extensions",
      "Champagne & Caviar Service"
    ],
    highlighted: false,
    icon: <ShieldCheck className="w-4 h-4 text-[#C5A880]" />
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="aura-section border-t border-[#C5A880]/15 bg-[#0B0B0B] text-[#F8F5F2] relative">
      {/* Background luxury glow accents */}
      <div className="absolute top-[20%] left-[-5%] w-[450px] h-[450px] bg-[#C5A880]/4 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[-5%] w-[450px] h-[450px] bg-[#B76E79]/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="aura-container relative z-10">
        
        {/* Section Title */}
        <SectionDivider variant="label" index="05" label="Packages" className="mb-14" />

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#C5A880] font-light block mb-3">Prestige Packages</span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight mb-6">
            Curated Beauty & <span className="italic text-luxury-gradient font-normal">Wellness Experiences</span>
          </h2>
          <div className="w-16 h-[1px] bg-[#C5A880]/30 mx-auto my-5" />
          <p className="text-xs sm:text-sm text-white/55 font-light leading-relaxed max-w-xl mx-auto">
            Indulge in our signature selections blending advanced hair design, detailed makeup artistry, and sensory body rejuvenation.
          </p>
        </div>

        {/* Pricing Cards Grid (Max Width 1200px, 30px Gaps) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] items-stretch mt-16 max-w-[1200px] mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col justify-between relative rounded-[20px] p-8 sm:p-10 transition-all duration-500 border overflow-hidden ${
                pkg.highlighted
                  ? "bg-gradient-to-b from-[#1C1712] via-[#0F0D0B] to-[#0A0A0A] border-[#C5A880]/60 shadow-[0_0_50px_rgba(197,168,128,0.15)] md:scale-[1.05] z-10 hover:scale-[1.07] hover:border-[#C5A880]/80 hover:shadow-[0_20px_45px_rgba(197,168,128,0.22)] hover:-translate-y-2"
                  : "bg-[#121214]/65 backdrop-blur-md border-[#C5A880]/15 shadow-2xl hover:scale-[1.02] hover:border-[#C5A880]/40 hover:shadow-[0_15px_30px_rgba(197,168,128,0.1)] hover:-translate-y-2"
              }`}
            >
              {/* Gold subtle background glow under featured card */}
              {pkg.highlighted && (
                <div className="absolute inset-0 bg-[#C5A880]/2 rounded-[20px] blur-[15px] -z-10 pointer-events-none group-hover:bg-[#C5A880]/5 transition-colors duration-500" />
              )}

              {/* Highlight Ribbon */}
              {pkg.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#C5A880] to-[#E8D9C5] text-[#0A0A0A] text-[8px] uppercase tracking-[0.3em] font-semibold px-6 py-1.5 shadow-xl select-none rounded-none">
                  Most Popular
                </div>
              )}

              <div>
                {/* Package Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="font-playfair text-xl sm:text-2xl font-light tracking-wide text-white mb-2">{pkg.name}</h3>
                    <p className="text-[11px] font-light text-white/50 leading-relaxed max-w-[210px]">{pkg.desc}</p>
                  </div>
                  <div className="p-2.5 bg-white/[0.03] border border-white/10 rounded-full shrink-0">
                    {pkg.icon}
                  </div>
                </div>

                {/* Price Section */}
                <div className="my-8 text-center bg-white/[0.02] border border-white/[0.05] py-5 rounded-[12px] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#C5A880]/5 via-transparent to-[#B76E79]/5" />
                  <span className="text-[8px] uppercase tracking-[0.25em] text-[#C5A880] font-light block mb-1">Investment</span>
                  <div className="flex items-baseline justify-center gap-1.5 relative z-10">
                    <span className="font-playfair text-3xl sm:text-4xl font-light text-white tracking-tight">{pkg.price}</span>
                    <span className="text-[9px] uppercase tracking-[0.16em] text-white/40">/ {pkg.period}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-10">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3.5 text-xs sm:text-sm font-light">
                      <div className="w-4.5 h-4.5 rounded-full border border-[#C5A880]/30 flex items-center justify-center shrink-0 mt-0.5 bg-[#C5A880]/5">
                        <Check className="w-2.5 h-2.5 text-[#C5A880]" />
                      </div>
                      <span className="text-white/85 leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="pt-4 border-t border-white/[0.04] mt-auto">
                <a
                  href="#booking"
                  className={`w-full ${
                    pkg.highlighted ? "aura-btn-primary bg-white text-black" : "aura-btn-outline"
                  } text-center text-[10px] tracking-[0.2em] font-light py-3.5 block`}
                >
                  Reserve Session
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
