"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import ScrollProgress from "@/components/ScrollProgress";

export default function Providers({ children }) {
  const pathname = usePathname();
  const scrollRef = useRef(null);

  useEffect(() => {
    let locomotiveScroll;

    const initScroll = async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      locomotiveScroll = new LocomotiveScroll({
        lenisOptions: {
          lerp: 0.07,
          smoothWheel: true,
          smoothTouch: false,
        },
      });

      scrollRef.current = locomotiveScroll;
    };

    initScroll();

    return () => {
      if (scrollRef.current) scrollRef.current.destroy();
    };
  }, [pathname]); // Re-init on route change

  return (
    <>
      <AnimatePresence mode="popLayout">
        <ScrollProgress />
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}