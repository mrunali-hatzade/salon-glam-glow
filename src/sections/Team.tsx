import { motion } from "framer-motion";
import Image from "@/components/Image";
import { Compass } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const IgIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LiIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);

const team = [
  {
    name: "Marcus Sterling", role: "Art Director & Master Stylist",
    specialty: "High-Fashion Hair Design & Precision Cuts",
    image: "/images/stylist_lead.png",
    bio: "With 14 years of editorial experience at Paris and London fashion weeks, Marcus designs structures that amplify individual facial balance.",
  },
  {
    name: "Sophia Loren", role: "Lead Bridal Makeup Artist",
    specialty: "Airbrush & Red Carpet Artistry",
    image: "/images/stylist_makeup.png",
    bio: "Sophia specializes in radiant HD airbrush techniques. Her designs have graced luxury bridal covers, highlighting natural symmetry with precision.",
  },
  {
    name: "Kiara Vance", role: "Holistic Wellness Director",
    specialty: "Aromatherapy & Advanced Dermal Clinic",
    image: "/images/stylist_spa.png",
    bio: "Kiara holds degrees in anatomical health and botanicals. She tailors deep dermal treatments that merge modern science with serene restoration.",
  },
];

export default function Team() {
  return (
    <section id="team" className="aura-section aura-section-light border-t border-[#C5A880]/15">
      <div className="absolute top-[25%] left-[5%] w-72 h-72 bg-[#C5A880]/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[25%] right-[5%] w-72 h-72 bg-[#B76E79]/4 rounded-full blur-[130px] pointer-events-none" />

      <div className="aura-container relative z-10">

        <SectionDivider variant="label" index="07" label="Stylists" className="mb-12 md:mb-14" />

        {/* Heading */}
        <div className="aura-heading-block">
          <h2 className="font-playfair aura-section-title font-extralight text-[#1A1410] mb-4 max-w-3xl">
            Meet Our{" "}
            <span className="italic font-normal text-luxury-gradient">Aesthetic Masters</span>
          </h2>
          <SectionDivider variant="ornament" className="max-w-[200px] w-full my-4" />
          <p className="text-sm md:text-base text-[#5C554F] font-light max-w-2xl text-center">
            Dedicated artists specializing in color formulation, structural hair design, bridal contours, and advanced skincare.
          </p>
        </div>

        {/* ── 3-column team grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 xl:gap-16 mt-12">
          {team.map((member, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.1 }}
              className="flex flex-col h-full bg-transparent group"
            >
              {/* Portrait */}
              <motion.div
                initial={{ clipPath: "inset(12% 12% 12% 12% round 0px)", scale: 0.94 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                className="relative w-full overflow-hidden aspect-[3/4] border border-[#E8D9C5]/30 bg-[#111]"
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top filter grayscale group-hover:grayscale-0 group-hover:scale-103 transition-all duration-700"
                />
              </motion.div>

              {/* Content underneath */}
              <div className="flex flex-col flex-1 pt-5">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A880] font-light">
                  {member.role}
                </span>
                <h3 className="font-playfair text-lg text-[#1A1410] font-normal mt-1.5 tracking-wide transition-colors duration-300 group-hover:text-[#C5A880]">
                  {member.name}
                </h3>
                <span className="text-[11px] text-[#7A6A58]/60 font-light tracking-wide mt-1 italic">
                  {member.specialty}
                </span>
                <p className="text-xs text-[#5C554F] font-light leading-relaxed mt-3 flex-1">
                  {member.bio}
                </p>

                {/* Clean social links */}
                <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[#E8D9C5]/30">
                  {[
                    { icon: <IgIcon />, label: "Instagram" },
                    { icon: <Compass className="w-3.5 h-3.5" />, label: "Pinterest" },
                    { icon: <LiIcon />, label: "LinkedIn" },
                  ].map(({ icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      className="text-[#7A6A58]/40 hover:text-[#C5A880] transition-colors duration-300 flex items-center gap-1 text-[9px] uppercase tracking-widest font-light"
                      aria-label={`${member.name} ${label}`}
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
