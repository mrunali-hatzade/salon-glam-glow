import { motion } from "framer-motion";
import Image from "@/components/Image";
import { Heart, MessageCircle } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const IgIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const posts = [
  { id: 1, image: "/images/hair_styling.png",         likes: "1.2k", comments: "48"  },
  { id: 2, image: "/images/bridal_makeup.png",        likes: "2.4k", comments: "102" },
  { id: 3, image: "/images/spa_wellness.png",         likes: "956",  comments: "31"  },
  { id: 4, image: "/images/skincare_treatment.png",   likes: "1.5k", comments: "62"  },
  { id: 5, image: "/images/nail_artistry.png",        likes: "1.8k", comments: "89"  },
  { id: 6, image: "/images/salon_interior.png",       likes: "3.1k", comments: "154" },
];

export default function InstagramFeed() {
  return (
    <section className="aura-section aura-section-light border-t border-[#C5A880]/15">
      <div className="aura-container relative z-10">
    
        <SectionDivider variant="label" index="09" label="Social" className="mb-10 md:mb-12" />

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <span className="aura-eyebrow mb-2 block">Follow Our Journey</span>
            <h2 className="font-playfair text-2xl md:text-3xl font-light text-[#1A1410] leading-[1.3]">
              Stories from{" "}
              <span className="italic font-normal text-luxury-gradient">@glamandglow_studio</span>
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#1A1410]/15 text-[#1A1410] hover:text-[#C5A880] hover:border-[#C5A880]/50 py-2.5 px-7 text-[10px] uppercase tracking-[0.16em] font-light flex items-center justify-center gap-3 transition-colors duration-300 shrink-0 w-full sm:w-auto"
          >
            <IgIcon />
            <span>Follow Atelier</span>
          </a>
        </div>

        {/* ── 6-column Instagram grid ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {posts.map((post, i) => (
            <motion.a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative aspect-square group overflow-hidden border border-[#1A1410]/[0.05] block"
            >
              <Image src={post.image} alt={`AURA Instagram post ${post.id}`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                <IgIcon />
                <div className="flex gap-4 text-white text-[10px] font-light">
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3 fill-white" />{post.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3 fill-white" />{post.comments}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
