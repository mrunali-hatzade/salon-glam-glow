import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const duration = 2400; // Total loading time
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsLoaded(true);
            setTimeout(onComplete, 800); // Wait for transition out
          }, 400);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          className="fixed inset-0 bg-luxury-black z-[99999] flex flex-col items-center justify-center select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Subtle Ambient Glowing Spot in Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex flex-col items-center">
            {/* Title Stagger */}
            <div className="overflow-hidden mb-6 flex items-center">
              {"GLAM & GLOW".split("").map((letter, i) => {
                const isAmp = letter === "&";
                return (
                  <motion.span
                    key={i}
                    className={`text-3xl md:text-5xl font-playfair inline-block ${
                      isAmp
                        ? "italic font-normal text-[#B76E79] mx-2 tracking-normal"
                        : "tracking-[0.15em] font-extralight text-[#C5A880] shimmer-text"
                    }`}
                    initial={{ y: 80, opacity: 0, scale: isAmp ? 0.75 : 1 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.06,
                      ease: [0.215, 0.61, 0.355, 1]
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                );
              })}
            </div>

            {/* Subtext */}
            <motion.p 
              className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-luxury-gold font-light mb-12 opacity-80 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              B E A U T Y &nbsp; S A L O N &nbsp; & &nbsp; M A K E U P &nbsp; S T U D I O
            </motion.p>
            
            {/* Numeric Progress Indicator */}
            <div className="relative flex flex-col items-center w-[180px]">
              <motion.div 
                className="text-xs tracking-[0.2em] text-luxury-beige mb-2 font-mono font-light"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {Math.round(progress)}%
              </motion.div>
              
              {/* Progress Line */}
              <div className="w-full h-[1px] bg-white/10 overflow-hidden relative">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-luxury-gold to-luxury-rose"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
