import { useState, useRef, useEffect } from "react";
import Image from "./Image";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfter({ beforeImage, afterImage }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[350px] md:h-[450px] overflow-hidden rounded-none border border-white/10 select-none cursor-ew-resize group"
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
      data-cursor="drag"
    >
      {/* After Image (Full background) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={afterImage}
          alt="After transformation"
          fill
          sizes="(max-w-768px) 100vw, 50vw"
          className="object-cover pointer-events-none"
          priority={false}
        />
      </div>
      <div className="absolute top-4 right-4 bg-luxury-black/75 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-none text-[10px] uppercase tracking-widest text-luxury-gold z-10">
        After
      </div>

      {/* Before Image (Clip Path based on slider position) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={beforeImage}
            alt="Before transformation"
            fill
            sizes="(max-w-768px) 100vw, 50vw"
            className="object-cover pointer-events-none"
            priority={false}
          />
        </div>
        <div className="absolute top-4 left-4 bg-luxury-black/75 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-none text-[10px] uppercase tracking-widest text-white/70 z-10">
          Before
        </div>
      </div>

      {/* Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-[1.5px] bg-luxury-gold z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Breathing Pulse Glow Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-luxury-gold/5 border border-luxury-gold/25 animate-pulse-slow pointer-events-none" />

        {/* Drag handle button indicator */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0A0A0B]/95 border border-luxury-gold flex items-center justify-center shadow-[0_0_20px_rgba(197,168,128,0.15)] group-hover:shadow-[0_0_25px_rgba(197,168,128,0.38)] group-hover:scale-110 transition-all duration-300 pointer-events-none">
          <div className="flex space-x-1.5">
            <span className="w-1.5 h-1.5 border-l border-b border-luxury-gold rotate-45" />
            <span className="w-1.5 h-1.5 border-r border-t border-luxury-gold rotate-45" />
          </div>
        </div>
      </div>
    </div>
  );
}
