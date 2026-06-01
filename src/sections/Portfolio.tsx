import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Image from "@/components/Image";
import BeforeAfter from "@/components/BeforeAfter";
import SectionDivider from "@/components/SectionDivider";

type Category = "all" | "hair" | "makeup" | "nails" | "spa";

const gallery = [
  { id: 1, category: "hair"   as Category, title: "Caramel French Balayage",   image: "/images/hair_after.png" },
  { id: 2, category: "makeup" as Category, title: "Royal Golden Bridal Glow",  image: "/images/bridal_makeup.png" },
  { id: 3, category: "makeup" as Category, title: "Couture Styling & Makeup Studio",  image: "/images/glam_glow_interior_2.png" },
  { id: 4, category: "hair"   as Category, title: "Bespoke Editorial Waves",   image: "/images/hair_styling.png" },
  { id: 5, category: "nails"  as Category, title: "Metallic Rose Gold Art",    image: "/images/nail_artistry.png" },
  { id: 6, category: "spa"    as Category, title: "Rejuvenating Botanical Peel",image: "/images/skincare_treatment.png" },
];

const filters: { label: string; value: Category }[] = [
  { label: "All Works",     value: "all"    },
  { label: "Hair Artistry", value: "hair"   },
  { label: "Bridal Makeup", value: "makeup" },
  { label: "Nail Designs",  value: "nails"  },
  { label: "Spa Sanctuary", value: "spa"    },
];

export default function Portfolio() {
  const [filter, setFilter]           = useState<Category>("all");
  const [lightbox, setLightbox]       = useState<string | null>(null);

  const filtered = filter === "all" ? gallery : gallery.filter(i => i.category === filter);

  return (
    <section id="portfolio" className="aura-section border-t border-[#C5A880]/15">
      <div className="absolute top-[25%] right-[5%] w-72 h-72 bg-[#C5A880]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[25%] left-[5%] w-72 h-72 bg-[#B76E79]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="aura-container relative z-10">

        <SectionDivider variant="label" index="04" label="Portfolio" className="mb-12 md:mb-14" />

        {/* Section heading */}
        <div className="aura-heading-block">
          <h2 className="font-playfair aura-section-title font-extralight text-white mb-4 max-w-3xl">
            Our Masterpiece{" "}
            <span className="italic font-normal text-luxury-gradient">Transformations</span>
          </h2>
          <SectionDivider variant="ornament" className="max-w-[200px] w-full mt-4" />
        </div>

        {/* ── Before / After widget ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-20 items-center mb-14 md:mb-20">
          <div className="w-full">
            <BeforeAfter beforeImage="/images/hair_before.png" afterImage="/images/hair_after.png" />
          </div>
          <div className="flex flex-col gap-5 max-w-xl">
            <span className="aura-eyebrow mb-0">Interactive Case Study</span>
            <h3 className="font-playfair text-2xl md:text-3xl font-light text-white tracking-wide leading-[1.25]">
              Hair Balancing & Balayage
            </h3>
            <SectionDivider variant="tick" className="items-start my-1" />
            <p className="aura-section-copy">
              Observe the transition from dry, dull hair into a deeply conditioned honey balayage. Our coloring rituals use bond-repair care to protect structure while creating soft dimension and lasting shine.
            </p>
            <p className="text-[11px] text-white/30 font-light italic">
              *Drag the interactive handle to compare before and after.
            </p>
          </div>
        </div>

        {/* ── Divider ── */}
        <SectionDivider variant="double-rule" className="mb-12" />

        {/* ── Filter tabs ── */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-10 mb-6">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`relative text-[10px] uppercase tracking-[0.3em] py-2 font-light transition-colors duration-300 focus:outline-none ${
                filter === f.value ? "text-[#C5A880]" : "text-white/35 hover:text-white/70"
              }`}
            >
              {f.label}
              {filter === f.value && (
                <motion.div
                  layoutId="portfolio-tab"
                  className="absolute bottom-0 inset-x-0 h-[1px] bg-[#C5A880]"
                  transition={{ type: "spring", stiffness: 280, damping: 32 }}
                />
              )}
            </button>
          ))}
        </div>

        <SectionDivider variant="fade" className="mb-10" />

        {/* ── Gallery grid ── */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.38 }}
                onClick={() => setLightbox(item.image)}
                className="relative group overflow-hidden cursor-pointer border border-white/[0.05] h-[280px] md:h-[340px] bg-[#111]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-400 z-10">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-[#C5A880] font-light block mb-1">{item.category}</span>
                    <div className="w-5 h-[1px] bg-[#C5A880]/40 mb-2" />
                    <h4 className="text-sm font-playfair text-white">{item.title}</h4>
                  </div>
                  <div className="p-2 bg-[#0A0A0A]/90 border border-white/10 rounded-full text-[#C5A880]">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/96 flex items-center justify-center p-6 cursor-zoom-out"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 p-2.5 bg-white/5 border border-white/10 rounded-full text-white hover:text-[#C5A880] transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.93 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.93 }}
              transition={{ duration: 0.3 }}
              className="relative border border-white/10 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={lightbox} alt="Enlarged" width={1200} height={800} className="w-auto h-auto max-w-[90vw] max-h-[85vh] object-contain" priority />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
