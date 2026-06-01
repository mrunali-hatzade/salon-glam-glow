import { motion } from "framer-motion";
import { Award, ShieldCheck, Sparkles, HeartHandshake, Gem } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const features = [
  {
    num: "01",
    title: "Certified Experts",
    desc: "Our stylists and therapists hold international certifications and have trained under elite global beauty directors.",
    icon: <Award className="w-5 h-5 text-[#C5A880]" />
  },
  {
    num: "02",
    title: "Premium Organic Products",
    desc: "We formulate and apply treatments using strictly organic, botanical, and cruelty-free luxury hair and skin elixirs.",
    icon: <Gem className="w-5 h-5 text-[#C5A880]" />
  },
  {
    num: "03",
    title: "Hygienic Sanctuary",
    desc: "Our spaces are sanitized with surgical-grade precision before and after every session, offering absolute safety.",
    icon: <ShieldCheck className="w-5 h-5 text-[#C5A880]" />
  },
  {
    num: "04",
    title: "Personalized Styling",
    desc: "Every appointment begins with a one-on-one consultation to match treatments to your facial symmetry and skin structure.",
    icon: <Sparkles className="w-5 h-5 text-[#C5A880]" />
  },
  {
    num: "05",
    title: "Affordable Luxury",
    desc: "We offer high-end, editorial-grade services with transparent pricing, making premium beauty care accessible.",
    icon: <HeartHandshake className="w-5 h-5 text-[#C5A880]" />
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="aura-section aura-section-light border-t border-[#C5A880]/15">
      {/* Background shapes */}
      <div className="absolute top-[10%] right-[-5%] w-96 h-96 bg-[#C5A880]/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-96 h-96 bg-[#B76E79]/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="aura-container relative z-10">
        
        <SectionDivider variant="label" index="03" label="Why Choose Us" className="mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Column - Sticky content */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#C5A880] font-medium block mb-3">Our Values</span>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-light text-[#1A1410] leading-tight mb-6">
              Designed For Your <br />
              <span className="italic text-luxury-gradient font-normal">Natural Elegance</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#C5A880]/30 my-6" />
            <p className="text-sm md:text-base text-[#5C554F] font-light leading-relaxed mb-8">
              At Glam & Glow, we balance advanced beauty science with calm, intentional hospitality to create a truly visual and sensory self-care experience.
            </p>
            
            <div className="hidden lg:block relative w-full h-[220px] overflow-hidden border border-[#C5A880]/15">
              <img 
                src="/images/glam_glow_interior_1.png" 
                alt="Glam & Glow Salon Space" 
                className="object-cover w-full h-full filter saturate-75 brightness-95" 
              />
              <div className="absolute inset-0 bg-black/5" />
            </div>
          </div>

          {/* Right Column - Features list */}
          <div className="lg:col-span-7 space-y-6">
            {features.map((f, i) => (
              <motion.div
                key={f.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex items-start gap-5 sm:gap-7 p-6 sm:p-8 bg-white border border-[#E8D9C5]/30 hover:border-[#C5A880]/30 hover:shadow-xl hover:shadow-[#C5A880]/5 transition-all duration-500 relative group"
              >
                {/* Number & Icon */}
                <div className="flex flex-col items-center">
                  <span className="font-playfair text-2xl font-light text-[#C5A880]/60 mb-2">{f.num}</span>
                  <div className="p-2.5 bg-[#F8F3EC] border border-[#E8D9C5]/40 rounded-none group-hover:bg-[#C5A880] group-hover:text-white transition-colors duration-300">
                    {f.icon}
                  </div>
                </div>

                {/* Text Content */}
                <div className="space-y-2">
                  <h3 className="font-playfair text-lg sm:text-xl font-normal text-[#1A1410] tracking-wide transition-colors duration-300 group-hover:text-[#C5A880]">
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7A6A58] font-light leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
