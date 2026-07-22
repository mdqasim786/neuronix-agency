"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor-hover]")
      ) {
        ringRef.current?.classList.add("scale-150", "opacity-50");
        cursorRef.current?.classList.add("scale-150");
      } else {
        ringRef.current?.classList.remove("scale-150", "opacity-50");
        cursorRef.current?.classList.remove("scale-150");
      }
    };

    document.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);
    return () => {
      document.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="hidden lg:block fixed inset-0 pointer-events-none z-[9999]">
      <motion.div
        ref={cursorRef}
        className="absolute w-2 h-2 bg-[#F7F2D4] rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-150"
        style={{ left: springX, top: springY }}
      />
      <motion.div
        ref={ringRef}
        className="absolute w-8 h-8 border border-[#F7F2D4] rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-150"
        style={{ left: springX, top: springY }}
      />
    </div>
  );
}
