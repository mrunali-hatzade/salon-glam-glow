import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "hover" | "drag" | "view">("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 28, stiffness: 950, mass: 0.1 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Add custom cursor styling class globally
    document.documentElement.classList.add("custom-cursor-active");

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Global Hover Detectors
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const closestLink = target.closest("a, button, select, input, textarea, [role='button']");
      const closestDrag = target.closest("[data-cursor='drag']");
      const closestView = target.closest("[data-cursor='view']");

      if (closestDrag) {
        setCursorType("drag");
      } else if (closestView) {
        setCursorType("view");
      } else if (closestLink) {
        setCursorType("hover");
      } else {
        setCursorType("default");
      }
    };

    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[99999] hidden md:block"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-8.3%",
      }}
      animate={{
        scale: isClicked ? 0.85 : cursorType === "hover" ? 1.35 : 1,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      <div className="relative flex items-center justify-center">
        {/* Ambient glow under cursor when hovering links */}
        {cursorType === "hover" && (
          <motion.div
            className="absolute w-12 h-12 rounded-full bg-[#C5A880]/15 blur-md"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Elegant Animated Hair Shears (Scissors) */}
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#C5A880"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
        >
          {/* Group 1 (Left handle, Right blade) */}
          <motion.g
            animate={{
              rotate: isClicked ? -3 : cursorType === "hover" ? 14 : 0,
            }}
            style={{ originX: "12px", originY: "12px" }}
            transition={{ duration: 0.12, ease: "easeOut" }}
          >
            <circle cx="8" cy="19" r="2.5" />
            <path d="M 8 19 L 12 12 L 12 2" />
          </motion.g>

          {/* Group 2 (Right handle, Left blade) */}
          <motion.g
            animate={{
              rotate: isClicked ? 3 : cursorType === "hover" ? -14 : 0,
            }}
            style={{ originX: "12px", originY: "12px" }}
            transition={{ duration: 0.12, ease: "easeOut" }}
          >
            <circle cx="16" cy="19" r="2.5" />
            <path d="M 16 19 L 12 12 L 12 2" />
          </motion.g>

          {/* Golden Pivot Screw */}
          <circle cx="12" cy="12" r="1.2" fill="#C5A880" stroke="#0A0A0A" strokeWidth="0.5" />
        </svg>
      </div>
    </motion.div>
  );
}
