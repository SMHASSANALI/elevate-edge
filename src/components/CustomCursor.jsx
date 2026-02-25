'use client';
import { useCursor } from '@/context/CursorContext';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { useEffect } from 'react';

export default function CustomCursor() {
  const { latchedElement } = useCursor();
  
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High-performance springs
  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);
  const w = useSpring(20, springConfig);
  const h = useSpring(20, springConfig);
  const r = useSpring(100, springConfig); // Border Radius
  const zIndex = useMotionValue(100);
  
  useEffect(() => {
    const moveCursor = (e) => {
      if (!latchedElement) {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        w.set(20);
        h.set(20);
        r.set(100);
        zIndex.set(100);
      } else {
        // LATCH LOGIC: Lock to the element's center and match size
        const { width, height, left, top } = latchedElement;
        mouseX.set(left + width / 2);
        mouseY.set(top + height / 2);
        w.set(width + 20);
        h.set(height + 10);
        r.set(4);
        zIndex.set(latchedElement.zIndex - 1); // Ensure cursor is behind the latched element
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [latchedElement, mouseX, mouseY, w, h, r]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none bg-white mix-blend-difference"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        width: w,
        height: h,
        borderRadius: r,
        zIndex: zIndex,
      }}
    />
  );
}