import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const IgIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const columns = [
  {
    title: "GLAM & GLOW",
    content: (
      <div className="flex flex-col gap-4">
        <p className="text-xs text-white/45 font-light leading-relaxed">
          A luxury beauty salon and makeup studio for the discerning modern client, where couture artistry merges with bespoke wellness.
        </p>
        <div className="flex gap-4 mt-2">
          {[IgIcon].map((Icon, i) => (
            <a key={i} href="#" className="p-2 bg-white/[0.05] border border-white/10 hover:border-[#C5A880] text-white hover:text-[#C5A880] rounded-full transition-colors" aria-label="Instagram">
              <Icon />
            </a>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Navigation",
    content: (
      <nav className="flex flex-col gap-2.5">
        {["Home","About","Services","Portfolio","Stylists","Booking","Contact"].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`}
            className="text-xs text-white/42 font-light tracking-wide hover:text-[#C5A880] flex items-center gap-2 group transition-colors">
            <span className="w-3 h-[1px] bg-white/20 group-hover:bg-[#C5A880] transition-colors inline-block" />
            {l}
          </a>
        ))}
      </nav>
    ),
  },
  {
    title: "Services",
    content: (
      <ul className="flex flex-col gap-2.5">
        {["Hair Styling & Design","Hair Coloring & Balayage","Bridal Makeup","Spa & Rejuvenation","Skincare & Facials","Luxury Nail Artistry"].map(s => (
          <li key={s} className="text-xs text-white/42 font-light tracking-wide hover:text-[#C5A880] cursor-pointer transition-colors flex items-center gap-2 group">
            <span className="w-3 h-[1px] bg-white/20 group-hover:bg-[#C5A880] transition-colors inline-block" />
            {s}
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "Stay Connected",
    content: <NewsletterCol />,
  },
];

function NewsletterCol() {
  const [email, setEmail] = useState("");
  const [sent, setSent]   = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-white/45 font-light leading-relaxed">
        Subscribe to receive exclusive beauty editorials, early access offers, and seasonal rituals.
      </p>
      {sent ? (
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-light">Thank you. You're on the list.</p>
      ) : (
        <form
          onSubmit={e => { e.preventDefault(); if (email) setSent(true); }}
          className="flex items-stretch border border-white/10 overflow-hidden"
        >
          <input
            type="email" required value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 bg-transparent px-4 text-xs text-white placeholder:text-white/25 font-light outline-none min-w-0 py-3"
          />
          <button type="submit" className="px-4 bg-[#C5A880] hover:bg-[#A27961] text-[#0A0A0A] transition-colors shrink-0 flex items-center justify-center" aria-label="Subscribe">
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
      <div className="pt-2 flex flex-col gap-1.5">
        {["742 Fifth Avenue, New York NY","concierge@glamandglowbeauty.com","+1 (212) 555-0190"].map(l => (
          <p key={l} className="text-[11px] text-white/35 font-light tracking-wide">{l}</p>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0A0A] text-[#F4EFEA] pt-16 pb-10 overflow-hidden">
      <div className="absolute bottom-0 right-[10%] w-64 h-64 bg-[#B76E79]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="aura-container relative z-10">

        {/* ── Top ornament ── */}
        <SectionDivider variant="ornament" className="mb-14" />

        {/* ── 4-column grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10 mb-14">
          {columns.map(({ title, content }) => (
            <div key={title} className="flex flex-col gap-5">
              {title === "GLAM & GLOW" ? (
                <div className="flex items-center gap-1">
                  <span className="shimmer-text text-[10px] tracking-[0.25em] font-light">GLAM</span>
                  <span className="font-playfair italic font-medium text-[11px] text-[#B76E79]">&</span>
                  <span className="shimmer-text text-[10px] tracking-[0.25em] font-light">GLOW</span>
                </div>
              ) : (
                <h4 className="text-[9px] uppercase tracking-[0.35em] text-[#C5A880] font-light">{title}</h4>
              )}
              <div className="w-6 h-[1px] bg-[#C5A880]/25" />
              {content}
            </div>
          ))}
        </div>

        {/* ── Bottom rule ── */}
        <SectionDivider variant="fade" className="mb-8" />

        {/* Copyright row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/28 font-light tracking-wide">
            © {new Date().getFullYear()} Glam & Glow Beauty Salon & Makeup Studio. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {["Privacy Policy","Terms of Service","Cookie Settings"].map(l => (
              <a key={l} href="#" className="text-[10px] text-white/28 hover:text-[#C5A880] font-light tracking-wide transition-colors">{l}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
