import { motion } from "framer-motion";
import { Scissors, Sparkles, Flower2, Heart, Activity, Wand2, Calendar } from "lucide-react";
import Image from "@/components/Image";
import SectionDivider from "@/components/SectionDivider";

interface ServiceItem {
  name: string;
  price: string;
  duration: string;
  description: string;
}

interface ServiceCategory {
  title: string;
  icon: React.ReactNode;
  image: string;
  items: ServiceItem[];
}

const services: ServiceCategory[] = [
  {
    title: "Hair Styling & Design",
    icon: <Scissors className="w-4 h-4 text-[#C5A880]" />,
    image: "/images/hair_styling.png",
    items: [
      { name: "Couture Blowout & Wave",       price: "$95+",  duration: "45 min", description: "Bespoke styling with signature smoothing elixir." },
      { name: "Precision Master Cut",          price: "$150+", duration: "60 min", description: "Structural haircuts tailored to your facial symmetry." },
      { name: "Editorial Special Event Updo",  price: "$180+", duration: "75 min", description: "High-fashion hair sculpture for galas and occasions." },
    ],
  },
  {
    title: "Hair Coloring & Balayage",
    icon: <Sparkles className="w-4 h-4 text-[#C5A880]" />,
    image: "/images/hair_after.png",
    items: [
      { name: "Signature French Balayage",         price: "$320+", duration: "180 min", description: "Hand-painted highlights for seamless dimension." },
      { name: "Full Foil Highlight Customization",  price: "$280+", duration: "150 min", description: "Multi-tonal depth highlighting with bond protection." },
      { name: "Gloss & Tone Revitalization",        price: "$110+", duration: "60 min",  description: "Deep conditioning glaze to restore pigment shine." },
    ],
  },
  {
    title: "Bridal Makeup & Aesthetics",
    icon: <Wand2 className="w-4 h-4 text-[#C5A880]" />,
    image: "/images/bridal_makeup.png",
    items: [
      { name: "Bridal Airbrush Masterclass",      price: "$450+",      duration: "90 min", description: "HD waterproof airbrush application including trial." },
      { name: "Editorial Red Carpet Glam",         price: "$220+",      duration: "60 min", description: "Contoured artistry with luxury false lashes." },
      { name: "Bespoke Bridal Entourage Makeup",   price: "$150/person", duration: "45 min", description: "Harmonized elegant looks for the bridal court." },
    ],
  },
  {
    title: "Spa & Body Rejuvenation",
    icon: <Flower2 className="w-4 h-4 text-[#C5A880]" />,
    image: "/images/spa_wellness.png",
    items: [
      { name: "Sensory Hot Stone Massage",    price: "$180", duration: "90 min", description: "Volcanic basalt stones in botanical aromatherapy oils." },
      { name: "Dead Sea Mud Silk Body Wrap",  price: "$210", duration: "75 min", description: "Full-body mineral exfoliation and moisturizing cocoon." },
      { name: "Deep Tissue Muscle Therapy",   price: "$160", duration: "60 min", description: "Targeted release of tension zones via acupressure." },
    ],
  },
  {
    title: "Skincare & Facial Clinic",
    icon: <Activity className="w-4 h-4 text-[#C5A880]" />,
    image: "/images/skincare_treatment.png",
    items: [
      { name: "Glam & Glow Signature Hydrafacial",      price: "$250", duration: "60 min", description: "3-step cleanse, extract, and fuse with hyaluronic boosters." },
      { name: "Collagen Induction Peel",          price: "$190", duration: "45 min", description: "Organic acid peel targeting fine lines and pigmentation." },
      { name: "Glow & Lift Microcurrent Facial",  price: "$220", duration: "75 min", description: "Non-invasive face lift via microcurrent waves." },
    ],
  },
  {
    title: "Luxury Nail Artistry",
    icon: <Heart className="w-4 h-4 text-[#C5A880]" />,
    image: "/images/nail_artistry.png",
    items: [
      { name: "Gel-X Sculpted Extensions",      price: "$160+",    duration: "90 min", description: "Soft gel extensions with custom metallic overlays." },
      { name: "Organic Japanese Gel Manicure",   price: "$90",      duration: "60 min", description: "Non-toxic structure gel with precision cuticle care." },
      { name: "Bespoke Hand-Painted Nail Art",   price: "$50/tier", duration: "30 min", description: "Custom geometric foil, marble, or fine-line art." },
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="aura-section border-t border-[#C5A880]/15">
      {/* Cinematic ambient lighting */}
      <div className="absolute top-[15%] left-[2%] w-[450px] h-[450px] bg-[#B76E79]/3 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[15%] right-[2%] w-[450px] h-[450px] bg-[#C5A880]/3 rounded-full blur-[160px] pointer-events-none" />

      <div className="aura-container relative z-10">
        
        {/* ── Section Intro ── */}
        <SectionDivider variant="label" index="01" label="Services" className="mb-8" />
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-light text-white tracking-wide leading-tight mb-6">
            Our Fine Menu Of <span className="italic text-luxury-gradient">Bespoke Treatments</span>
          </h2>
          <div className="w-16 h-[1px] bg-[#C5A880]/30 mx-auto my-6" />
          <p className="text-sm md:text-base text-white/50 font-light leading-relaxed max-w-xl mx-auto">
            Explore our curated menu of precision styling, creative coloring, botanical skincare, and luxury spa treatments, priced transparently and crafted to fit your lifestyle.
          </p>
        </div>

        {/* ── Services Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-10 items-start mt-12">
          {services.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-[#111112]/40 backdrop-blur-md border border-white/[0.04] hover:border-[#C5A880]/20 hover:shadow-[0_0_50px_rgba(197,168,128,0.06)] hover:-translate-y-1 transition-all duration-700 rounded-none shadow-2xl relative"
            >
              {/* Aspect-[4/5] Portrait Image Wrapper */}
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-black/40">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-[1200ms] ease-out"
                  priority={idx < 3}
                />
                
                {/* Soft editorial gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent opacity-90 group-hover:opacity-85 transition-opacity duration-700" />
                
                {/* Category Header Floating on Image */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3">
                  <span className="p-2 bg-black/60 border border-white/10 text-[#C5A880] backdrop-blur-sm">
                    {category.icon}
                  </span>
                  <h3 className="font-playfair text-xl font-light tracking-wide text-white uppercase drop-shadow-md">
                    {category.title}
                  </h3>
                </div>
              </div>

              {/* Service List Details */}
              <div className="flex flex-col gap-6 p-6 sm:p-8 md:p-10">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="group/item flex flex-col gap-3">
                    {/* Row 1: Name and Price with Dotted Leader */}
                    <div className="flex items-baseline justify-between w-full">
                      <span className="font-playfair text-base sm:text-lg text-white group-hover/item:text-[#C5A880] transition-colors duration-300 leading-tight">
                        {item.name}
                      </span>
                      {/* Dotted Leader Line */}
                      <span className="flex-grow border-b border-dotted border-white/10 mx-2 h-[1px] relative -top-[4px]" />
                      <span className="font-mono text-[13px] font-medium text-[#C5A880] shrink-0 tracking-wider">
                        {item.price}
                      </span>
                    </div>

                    {/* Row 2: Description */}
                    <p className="text-[12px] text-white/45 font-light leading-relaxed pr-2">
                      {item.description}
                    </p>

                    {/* Row 3: Duration & Booking Trigger */}
                    <div className="flex justify-between items-center mt-1 border-t border-white/[0.03] pt-3">
                      <span className="text-[10px] text-white/30 font-mono tracking-widest uppercase">
                        {item.duration}
                      </span>
                      <a
                        href="#booking"
                        className="text-[9px] uppercase tracking-[0.25em] text-[#C5A880]/80 group-hover/item:text-[#C5A880] hover:text-white flex items-center gap-1.5 opacity-0 group-hover/item:opacity-100 translate-x-1 group-hover/item:translate-x-0 transition-all duration-300"
                      >
                        Reserve <Calendar className="w-3 h-3 opacity-80" />
                      </a>
                    </div>

                    {/* Separator between items */}
                    {itemIdx < category.items.length - 1 && (
                      <div className="h-[1px] bg-white/[0.04] w-full mt-4" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
