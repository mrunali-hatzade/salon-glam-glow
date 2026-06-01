import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, User, Phone, Mail, Clock, MessageSquare, Check, ChevronLeft, ChevronRight } from "lucide-react";
import confetti from "canvas-confetti";
import { generateWhatsAppLink } from "@/utils/whatsapp";
import SectionDivider from "@/components/SectionDivider";
import Image from "@/components/Image";

interface ServiceItem {
  name: string;
  price: string;
  duration: string;
  desc: string;
}

interface StylistItem {
  name: string;
  role: string;
  specialty: string;
  image: string;
}

const servicesList: ServiceItem[] = [
  { name: "Balayage Hair Coloring", price: "$320+", duration: "180 min", desc: "Signature French hand-painted dimensional highlights." },
  { name: "Couture Haircut & Style", price: "$150+", duration: "60 min", desc: "Precision structural haircut customized to facial balance." },
  { name: "Bridal Airbrush Makeup", price: "$450+", duration: "90 min", desc: "HD waterproof airbrush look including trial and lashes." },
  { name: "Glam & Glow Signature Hydrafacial", price: "$250", duration: "60 min", desc: "Cleanse, extract, and nourish with custom boosters." },
  { name: "Sensory Hot Stone Massage", price: "$180", duration: "90 min", desc: "Volcanic stones massage with aromatherapy botanicals." },
  { name: "Gel-X Sculpted Extensions", price: "$160+", duration: "90 min", desc: "Sculpted gel extensions with custom metallic details." },
];

const stylistsList: StylistItem[] = [
  { name: "Marcus Sterling", role: "Master Stylist", specialty: "Precision Cuts & Color", image: "/images/stylist_lead.png" },
  { name: "Sophia Loren", role: "Bridal Makeup Expert", specialty: "HD Airbrush Artistry", image: "/images/stylist_makeup.png" },
  { name: "Kiara Vance", role: "Wellness Therapist", specialty: "Botanicals & Dermal Care", image: "/images/stylist_spa.png" },
];

const timeSlots = ["09:00 AM", "10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"];

export default function BookingForm() {
  const [activeStep, setActiveStep] = useState(1); // 1: Service, 2: Stylist, 3: Contact & Schedule
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: servicesList[0].name,
    stylist: stylistsList[0].name,
    date: "",
    time: "10:00 AM",
    notes: "",
  });
  
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const selectService = (serviceName: string) => {
    setForm(p => ({ ...p, service: serviceName }));
    setActiveStep(2);
  };

  const selectStylist = (stylistName: string) => {
    setForm(p => ({ ...p, stylist: stylistName }));
    setActiveStep(3);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const triggerConfetti = () => {
    const end = Date.now() + 2500;
    const burst = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ["#C5A880", "#B76E79", "#FAFAFA"] });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ["#C5A880", "#B76E79", "#FAFAFA"] });
      if (Date.now() < end) requestAnimationFrame(burst);
    };
    burst();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date) {
      alert("Please fill in the required fields (Name, Phone, and Date) in Step 3.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      triggerConfetti();
      
      // Package details specifically for WhatsApp
      const waData = {
        ...form,
        stylist: form.stylist.includes("(") ? form.stylist : `${form.stylist} (Expert)`,
      };
      setTimeout(() => window.open(generateWhatsAppLink(waData), "_blank"), 1500);
    }, 1800);
  };

  const stepsHeader = [
    { num: 1, label: "Treatment" },
    { num: 2, label: "Specialist" },
    { num: 3, label: "Schedule" },
  ];

  return (
    <section id="booking" className="aura-section border-t border-[#C5A880]/15">
      <div className="absolute top-[20%] right-[8%] w-72 h-72 bg-[#C5A880]/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[20%] left-[8%] w-72 h-72 bg-[#B76E79]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="aura-container relative z-10">
        <SectionDivider variant="label" index="08" label="Booking" className="mb-12 md:mb-14" />

        {/* Heading */}
        <div className="aura-heading-block mb-12">
          <h2 className="font-playfair aura-section-title font-extralight text-white mb-4 max-w-3xl">
            Book Your{" "}
            <span className="italic font-normal text-luxury-gradient">Glam & Glow Experience</span>
          </h2>
          <SectionDivider variant="ornament" className="max-w-[200px] w-full my-4" />
          <p className="aura-section-copy max-w-xl text-center">
            Indulge in a personalized session. Select your treatment and master stylist to generate your instant WhatsApp confirmation.
          </p>
        </div>

        {/* ── Stepper Timeline Header ── */}
        {!success && (
          <div className="max-w-xl mx-auto flex items-center justify-between mb-12 relative px-4">
            <div className="absolute top-1/2 left-[10%] right-[10%] h-[1px] bg-white/10 -translate-y-1/2 z-0" />
            <div 
              className="absolute top-1/2 left-[10%] h-[1px] bg-[#C5A880] -translate-y-1/2 z-0 transition-all duration-500" 
              style={{ width: `${(activeStep - 1) * 40}%` }}
            />
            {stepsHeader.map((s) => (
              <button
                key={s.num}
                onClick={() => s.num < activeStep && setActiveStep(s.num)}
                disabled={s.num >= activeStep}
                className={`relative z-10 flex flex-col items-center gap-2 group focus:outline-none ${
                  s.num >= activeStep ? "cursor-default" : "cursor-pointer"
                }`}
              >
                <div 
                  className={`w-8 h-8 rounded-full border flex items-center justify-center text-[11px] font-mono transition-all duration-500 ${
                    s.num < activeStep
                      ? "bg-[#C5A880] border-[#C5A880] text-[#0A0A0A] font-semibold"
                      : s.num === activeStep
                      ? "bg-[#111] border-[#C5A880] text-white shadow-[0_0_15px_rgba(197,168,128,0.25)]"
                      : "bg-[#0A0A0A] border-white/10 text-white/40"
                  }`}
                >
                  {s.num < activeStep ? <Check className="w-3.5 h-3.5" /> : s.num}
                </div>
                <span 
                  className={`text-[9px] uppercase tracking-[0.2em] font-light transition-colors duration-500 ${
                    s.num === activeStep ? "text-[#C5A880]" : "text-white/40"
                  }`}
                >
                  {s.label}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* ── Form Card ── */}
        <div className="max-w-4xl mx-auto glassmorphism border border-white/[0.08] p-5 sm:p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center text-center py-12 gap-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#C5A880]/10 border border-[#C5A880] flex items-center justify-center text-[#C5A880] shadow-lg animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-playfair text-2xl font-normal text-white tracking-wide">Reservation Configured</h3>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-light mt-1">Directing to WhatsApp</p>
                </div>
                <p className="text-sm text-white/65 max-w-sm font-light leading-relaxed">
                  Thank you, <span className="text-white font-medium">{form.name}</span>. Your session on{" "}
                  <span className="text-white font-medium">{form.date}</span> at{" "}
                  <span className="text-white font-medium">{form.time}</span> is mapped. Please confirm in WhatsApp.
                </p>
                <button
                  onClick={() => {
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      service: servicesList[0].name,
                      stylist: stylistsList[0].name,
                      date: "",
                      time: "10:00 AM",
                      notes: "",
                    });
                    setSuccess(false);
                    setActiveStep(1);
                  }}
                  className="text-xs uppercase tracking-[0.2em] text-[#C5A880] border-b border-[#C5A880]/40 hover:border-[#C5A880] transition-colors pt-4"
                >
                  Book Another Session
                </button>
              </motion.div>
            ) : activeStep === 1 ? (
              /* ── STEP 1: SELECT SERVICE ── */
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-6"
              >
                <div className="flex justify-between items-center border-b border-white/[0.05] pb-4 mb-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-light">Step 1 of 3</span>
                  <h3 className="font-playfair text-xl text-white font-light">Select Your Treatment</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {servicesList.map((service) => (
                    <button
                      type="button"
                      key={service.name}
                      onClick={() => selectService(service.name)}
                      className={`flex flex-col text-left p-5 border transition-all duration-300 group/item relative ${
                        form.service === service.name
                          ? "bg-[#C5A880]/5 border-[#C5A880]/70"
                          : "bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex justify-between items-start w-full gap-4">
                        <span className="font-playfair text-base text-white group-hover/item:text-[#C5A880] transition-colors duration-300">
                          {service.name}
                        </span>
                        <span className="font-mono text-xs text-[#C5A880] shrink-0 font-medium tracking-wider">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/40 font-light leading-relaxed mt-2 pr-6">
                        {service.desc}
                      </p>
                      <div className="flex items-center justify-between w-full mt-4 pt-3 border-t border-white/[0.03]">
                        <span className="text-[9px] text-white/30 font-mono tracking-widest">{service.duration}</span>
                        <span className="text-[9px] uppercase tracking-widest text-[#C5A880] opacity-0 group-hover/item:opacity-100 translate-x-1 group-hover/item:translate-x-0 transition-all duration-300 flex items-center gap-1">
                          Select <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : activeStep === 2 ? (
              /* ── STEP 2: SELECT SPECIALIST ── */
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-6"
              >
                <div className="flex justify-between items-center border-b border-white/[0.05] pb-4 mb-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-light">Step 2 of 3</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveStep(1)}
                      className="text-[10px] uppercase tracking-widest text-white/40 hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <ChevronLeft className="w-3h-3" /> Back
                    </button>
                    <span className="text-white/20">|</span>
                    <h3 className="font-playfair text-xl text-white font-light">Choose Specialist</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {stylistsList.map((stylist) => (
                    <button
                      type="button"
                      key={stylist.name}
                      onClick={() => selectStylist(stylist.name)}
                      className={`flex flex-col items-center text-center p-6 border transition-all duration-500 group/stylist ${
                        form.stylist === stylist.name
                          ? "bg-[#C5A880]/5 border-[#C5A880]/70"
                          : "bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="relative w-24 h-24 rounded-full overflow-hidden border border-[#E8D9C5]/30 mb-4 bg-black/40">
                        <Image
                          src={stylist.image}
                          alt={stylist.name}
                          fill
                          className="object-cover object-top filter grayscale group-hover/stylist:grayscale-0 transition-all duration-700"
                        />
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-light block">
                        {stylist.role}
                      </span>
                      <h4 className="font-playfair text-base text-white font-normal mt-1">
                        {stylist.name}
                      </h4>
                      <p className="text-[10px] text-white/40 font-light italic mt-1.5">
                        {stylist.specialty}
                      </p>
                      
                      <div className="mt-5 w-full pt-3 border-t border-white/[0.03]">
                        <span className="text-[9px] uppercase tracking-widest text-[#C5A880] group-hover/stylist:tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-1">
                          Choose {stylist.name.split(" ")[0]} <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* ── STEP 3: CONTACT & SCHEDULE ── */
              <motion.form
                key="step3"
                onSubmit={onSubmit}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-6"
              >
                <div className="flex justify-between items-center border-b border-white/[0.05] pb-4 mb-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-light">Step 3 of 3</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="text-[10px] uppercase tracking-widest text-white/40 hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <ChevronLeft className="w-3 h-3" /> Back
                    </button>
                    <span className="text-white/20">|</span>
                    <h3 className="font-playfair text-xl text-white font-light">Confirm Schedule</h3>
                  </div>
                </div>

                {/* Selected Summary Badge */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/[0.02] border border-white/[0.04] p-4 text-xs font-light text-white/60 mb-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] block mb-1">Selected Treatment</span>
                    <span className="text-white text-sm font-playfair">{form.service}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] block mb-1">Assigned Specialist</span>
                    <span className="text-white text-sm font-playfair">{form.stylist}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                  {/* Full Name */}
                  <div className="flex flex-col">
                    <label className="aura-label">
                      <User className="w-3 h-3 text-[#C5A880]/60" /> Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={onChange}
                      placeholder="e.g. Genevieve Sterling"
                      className="aura-input"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="flex flex-col">
                    <label className="aura-label">
                      <Phone className="w-3 h-3 text-[#C5A880]/60" /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={onChange}
                      placeholder="e.g. +1 555 0199"
                      className="aura-input"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="flex flex-col">
                    <label className="aura-label">
                      <Mail className="w-3 h-3 text-[#C5A880]/60" /> Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      placeholder="e.g. client@luxury.com"
                      className="aura-input"
                    />
                  </div>

                  {/* Date selection */}
                  <div className="flex flex-col">
                    <label className="aura-label">
                      <Calendar className="w-3 h-3 text-[#C5A880]/60" /> Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={form.date}
                      onChange={onChange}
                      className="aura-input"
                    />
                  </div>
                </div>

                {/* Time Slot Custom Picker */}
                <div className="flex flex-col mt-2">
                  <label className="aura-label mb-3">
                    <Clock className="w-3 h-3 text-[#C5A880]/60" /> Select Time Slot
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((time) => (
                      <button
                        type="button"
                        key={time}
                        onClick={() => setForm(p => ({ ...p, time }))}
                        className={`px-4 py-2.5 text-xs font-mono tracking-wider transition-all duration-300 ${
                          form.time === time
                            ? "bg-[#C5A880] text-[#0A0A0A] font-semibold"
                            : "bg-white/[0.03] border border-white/5 text-white/60 hover:border-white/10 hover:text-white"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special Requests */}
                <div className="flex flex-col">
                  <label className="aura-label">
                    <MessageSquare className="w-3 h-3 text-[#C5A880]/60" /> Special Requests / Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={onChange}
                    placeholder="Any hair history, allergies, or customization preferences..."
                    className="aura-input resize-none"
                  />
                </div>

                {/* Submit Booking */}
                <div className="flex justify-center pt-2">
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    className="aura-btn-primary min-w-[220px] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-3"
                  >
                    {submitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
                        Generating Reservation...
                      </>
                    ) : (
                      <>
                        Request Booking <ChevronRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
