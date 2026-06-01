import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// ─── Variant Types ────────────────────────────────────────────
type DividerVariant =
  | "gold-line"        // Simple centered gold gradient line
  | "ornament"         // Diamond + flanking lines (premium editorial)
  | "fade"             // Full-width gradient fade — no visual line, just atmosphere
  | "tick"             // Short gold tick centered (minimal)
  | "double-rule"      // Two thin rules with a gap between them
  | "label";           // Section number / label with flanking rules

interface SectionDividerProps {
  variant?: DividerVariant;
  label?: string;       // used by "label" variant
  index?: string;       // e.g. "01", "02" for label variant
  className?: string;
}

export default function SectionDivider({
  variant = "gold-line",
  label,
  index,
  className = "",
}: SectionDividerProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  // ── gold-line ────────────────────────────────────────────────
  if (variant === "gold-line") {
    return (
      <div className={`w-full flex items-center justify-center my-6 ${className}`}>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C5A880]/60 to-transparent" />
      </div>
    );
  }

  // ── ornament ─────────────────────────────────────────────────
  if (variant === "ornament") {
    return (
      <div className={`w-full flex items-center justify-center gap-4 my-4 ${className}`}>
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C5A880]/30" />
        <div className="w-1.5 h-1.5 rotate-45 border border-[#C5A880] bg-transparent" />
        <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C5A880]/30" />
      </div>
    );
  }

  // ── fade ─────────────────────────────────────────────────────
  if (variant === "fade") {
    return (
      <div className={`w-full h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-10 my-6 ${className}`} />
    );
  }

  // ── tick ─────────────────────────────────────────────────────
  if (variant === "tick") {
    const isStart = className.includes("items-start");
    return (
      <div className={`flex flex-col my-2 ${className}`}>
        <div className={`w-[1px] h-4 bg-[#C5A880]/60 ${isStart ? "self-start" : "self-center"}`} />
      </div>
    );
  }

  // ── double-rule ───────────────────────────────────────────────
  if (variant === "double-rule") {
    return (
      <div className={`w-full flex flex-col gap-[3px] my-6 ${className}`}>
        <div className="w-full h-px bg-current opacity-[0.06]" />
        <div className="w-full h-px bg-current opacity-[0.06]" />
      </div>
    );
  }

  // ── label ─────────────────────────────────────────────────────
  if (variant === "label") {
    return (
      <div ref={ref} className={`flex items-center justify-center gap-6 py-2 ${className}`}>
        {/* Left flanking line with a tiny gold diamond accent */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-12 md:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#C5A880]/50" />
          <div className="w-1.5 h-1.5 rotate-45 border border-[#C5A880]/40 bg-transparent" />
        </div>
        
        <motion.div
          className="flex items-center gap-3 bg-[#C5A880]/5 px-4 py-2 border border-[#C5A880]/20 rounded-none tracking-wider backdrop-blur-sm shadow-[0_2px_10px_rgba(197,168,128,0.03)]"
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {index && (
            <span className="text-[10px] md:text-xs font-mono text-[#C5A880] tracking-widest font-medium">
              {index}
            </span>
          )}
          {index && label && (
            <div className="w-[1px] h-3 bg-[#C5A880]/30" />
          )}
          {label && (
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-normal text-[#C5A880] font-sans">
              {label}
            </span>
          )}
        </motion.div>

        {/* Right flanking line with a tiny gold diamond accent */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-1.5 h-1.5 rotate-45 border border-[#C5A880]/40 bg-transparent" />
          <div className="w-12 md:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#C5A880]/50" />
        </div>
      </div>
    );
  }

  return null;
}
