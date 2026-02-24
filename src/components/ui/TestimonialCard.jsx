// components/ui/TestimonialCard.tsx
"use client";

import { motion } from 'motion/react';
import Image from "next/image";

export default function TestimonialCard({ name, role, quote, image, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.12,
      }}
      whileHover={{ y: -8, transition: { duration: 0.4 } }}
      className="group relative bg-white border border-neutral-200 rounded-3xl p-10 md:p-12 overflow-hidden hover:border-neutral-900/30 hover:shadow-md transition-colors duration-500"
    >
      {/* subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-linear-to-br from-neutral-900/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-5 mb-8">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-neutral-200 group-hover:border-neutral-900/40 transition-colors">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>

          <div>
            <h4 className="font-medium text-xl tracking-tight text-neutral-900">
              {name}
            </h4>
            <p className="text-neutral-500 text-sm mt-0.5">{role}</p>
          </div>
        </div>

        <blockquote className="text-2xl leading-tight font-light text-neutral-800 italic">
          “{quote}”
        </blockquote>

        {/* small decorative quote mark */}
        <div className="absolute -top-6 -left-4 text-9xl text-neutral-900/10 font-serif leading-none pointer-events-none select-none">
          “
        </div>
      </div>
    </motion.div>
  );
}