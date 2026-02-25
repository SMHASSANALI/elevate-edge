// components/Navbar.tsx
"use client";

import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import Link from "next/link";
import Button from "./Button";
import { Magnetic } from "./MagneticWrapper";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-60 border-b border-neutral-200 bg-white/80 backdrop-blur-xl transform-3d"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-neutral-900 flex items-center justify-center text-white font-bold text-xl">
              E
            </div>
            <span className="font-space text-2xl tracking-tight font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
              Elevate Edge
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <nav className="flex gap-10 text-neutral-500">
              <Link
                href="/#services"
                className="hover:text-neutral-900 transition-colors relative z-60"
              >
                How We Help
              </Link>

              <Link
                href="/about"
                className="hover:text-neutral-900 transition-colors relative z-60"
              >
                About
              </Link>

              <Link
                href="/contact"
                className="hover:text-neutral-900 transition-colors relative z-60"
              >
                Contact
              </Link>
            </nav>

            <Button className="text-xs px-6 py-2.5">Book Strategy Call</Button>
          </div>

          {/* Mobile CTA only – you can add hamburger later if needed */}
          <div className="md:hidden">
            <Button className="text-[11px] px-4 py-2">Book Call</Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
