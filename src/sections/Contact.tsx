import React, { useState } from "react";
import Image from "@/components/Image";
import { MapPin, Phone, Mail, Clock, Send, ArrowUpRight } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const contactInfo = [
  { icon: <MapPin className="w-4 h-4" />,  label: "Location", lines: ["742 Fifth Avenue,", "10th Floor, New York, NY"] },
  { icon: <Phone className="w-4 h-4" />,   label: "Contact",  lines: ["Office: +1 (212) 555-0190", "Mobile: +1 (212) 555-0199"] },
  { icon: <Mail className="w-4 h-4" />,    label: "Email",    lines: ["concierge@glamandglowbeauty.com", "press@glamandglowbeauty.com"] },
  { icon: <Clock className="w-4 h-4" />,   label: "Hours",    lines: ["Tue - Sat: 09:00 AM - 08:00 PM", "Sun - Mon: Private Concierge Only"] },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent]  = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { alert("Please fill in all required fields."); return; }
    setTimeout(() => {
      setSent(true);
      setTimeout(() => { setSent(false); setForm({ name: "", email: "", message: "" }); }, 4000);
    }, 900);
  };

  return (
    <section id="contact" className="aura-section border-t border-[#C5A880]/15">
      <div className="absolute top-[20%] left-[5%] w-72 h-72 bg-[#C5A880]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-72 h-72 bg-[#B76E79]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="aura-container relative z-10">

        <SectionDivider variant="label" index="10" label="Contact" className="mb-12 md:mb-14" />

        {/* Heading */}
        <div className="aura-heading-block">
          <h2 className="font-playfair aura-section-title font-extralight text-white mb-4 max-w-3xl">
            Find Our{" "}
            <span className="italic font-normal text-luxury-gradient">Atelier Sanctuary</span>
          </h2>
          <SectionDivider variant="ornament" className="max-w-[200px] w-full mt-4" />
        </div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-20 items-start">

          {/* LEFT: info cards + form */}
          <div className="flex flex-col gap-10">

            {/* Info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-7">
              {contactInfo.map(({ icon, label, lines }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="p-3 bg-white/[0.06] border border-white/10 text-[#C5A880] shrink-0 mt-0.5">
                    {icon}
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.22em] text-white font-medium mb-2">{label}</h4>
                    {lines.map(l => (
                      <p key={l} className="text-xs text-white/55 font-light tracking-wide leading-relaxed">{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Divider before form */}
            <SectionDivider variant="fade" />

            {/* Quick inquiry form */}
            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <h3 className="font-playfair text-xl font-light text-white tracking-wide">Send a Quick Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input type="text"  name="name"  required placeholder="Your Name"  value={form.name}  onChange={onChange} className="aura-input" />
                <input type="email" name="email" required placeholder="Your Email" value={form.email} onChange={onChange} className="aura-input" />
              </div>

              <textarea name="message" required rows={4} placeholder="How may we serve you?"
                value={form.message} onChange={onChange} className="aura-input resize-none" />

              <div className="flex">
                <button type="submit" className="aura-btn-primary gap-3">
                  {sent ? "Sent Successfully" : (
                    <><span>Send Message</span><Send className="w-3.5 h-3.5" /></>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT: Map panel */}
          <div className="relative w-full h-[420px] lg:h-[560px] border border-white/[0.08] overflow-hidden shadow-2xl">
            {/* Map background */}
            <div className="absolute inset-0 grayscale contrast-[1.1] brightness-[0.3]">
              <Image src="/images/glam_glow_interior_1.png" alt="Glam & Glow Location" fill className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-black/55" />

            {/* Grid lines */}
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

            {/* Pin */}
            <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="absolute w-10 h-10 rounded-full bg-[#C5A880]/10 border border-[#C5A880]/40 animate-ping pointer-events-none" />
              <div className="relative z-10 p-4 rounded-full bg-[#0A0A0A]/95 border border-[#C5A880] text-[#C5A880] shadow-xl">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            {/* Address card */}
            <div className="absolute bottom-6 left-5 right-5 bg-[#141416]/80 backdrop-blur-xl border border-white/[0.07] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A880] font-light mb-1">Glam & Glow Studio</p>
                <p className="text-xs text-white/55 font-light tracking-wide">742 Fifth Avenue, 10th Floor, New York, NY</p>
              </div>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 aura-btn-primary py-2.5 px-5 text-[9px] shrink-0">
                Navigate <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
