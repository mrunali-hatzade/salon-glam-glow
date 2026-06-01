import { useState, useEffect, Suspense, lazy } from "react";
import Lenis from "lenis";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import ConciergeDock from "@/components/ConciergeDock";
import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";

// Lazily loaded sections — each becomes its own JS chunk
const ThreeBackground  = lazy(() => import("@/components/ThreeBackground"));
const About            = lazy(() => import("@/sections/About"));
const Services         = lazy(() => import("@/sections/Services"));
const WhyChooseUs      = lazy(() => import("@/sections/WhyChooseUs"));
const Portfolio        = lazy(() => import("@/sections/Portfolio"));
const Pricing          = lazy(() => import("@/sections/Pricing"));
const Testimonials     = lazy(() => import("@/sections/Testimonials"));
const Team             = lazy(() => import("@/sections/Team"));
const BookingForm      = lazy(() => import("@/sections/BookingForm"));
const InstagramFeed    = lazy(() => import("@/sections/InstagramFeed"));
const Contact          = lazy(() => import("@/sections/Contact"));
const Footer           = lazy(() => import("@/sections/Footer"));

// Lightweight visual rule between sections
function Rule() {
  return null;
}

// Skeleton placeholder while lazy sections load
const Skeleton = ({ height = "500px" }: { height?: string }) => (
  <div className="aura-section" style={{ minHeight: height, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div className="w-8 h-8 border-2 border-[#C5A880]/30 border-t-[#C5A880] rounded-full animate-spin" />
  </div>
);

export default function App() {
  const [loading, setLoading] = useState(true);

  // Lenis v1.x smooth scroll — runs after preloader is dismissed
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    (window as any).__lenis = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      delete (window as any).__lenis;
    };
  }, [loading]);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="relative min-h-screen bg-[#0A0A0A] text-[#F4EFEA]" style={{ overflowX: "clip" }}>

          {/* Custom luxury cursor */}
          <CustomCursor />

          {/* Floating Concierge Action Pill */}
          <ConciergeDock />

          {/* 3D background particles */}
          <Suspense fallback={null}>
            <ThreeBackground />
          </Suspense>

          {/* Sticky navbar */}
          <Navbar />

          {/* ── Page Sections ────────────────────────────────────── */}
          <main className="relative z-10">

            <Hero />
            <Rule />

            <Suspense fallback={<Skeleton height="850px" />}><Services /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="650px" />}><About /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="600px" />}><WhyChooseUs /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="900px" />}><Portfolio /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="600px" />}><Pricing /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="500px" />}><Testimonials /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="750px" />}><Team /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="700px" />}><BookingForm /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="400px" />}><InstagramFeed /></Suspense>
            <Rule />

            <Suspense fallback={<Skeleton height="600px" />}><Contact /></Suspense>

          </main>

          {/* Footer outside main */}
          <Suspense fallback={<Skeleton height="350px" />}><Footer /></Suspense>

        </div>
      )}
    </>
  );
}
