"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { useCursor } from "@/context/CursorContext";

export const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const { setLatchedElement } = useCursor();
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const zIndex = window.getComputedStyle(ref.current).zIndex || 5;

    // Send dimensions to the global cursor
    setLatchedElement({
      width,
      height,
      left,
      top,
      // Ensure zIndex is a number and defaults to 1 if 'auto'
      zIndex: zIndex === "auto" ? 5 : parseInt(zIndex, 10),
    });

    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 }); // The "Pull" effect
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setLatchedElement(null); // Release latch
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      className="relative z-10"
    >
      {children}
    </motion.div>
  );
};
