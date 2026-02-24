// components/ui/ServiceCard.tsx
"use client";

import { motion } from 'motion/react';

export default function ServiceCard({ title, desc, icon, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -12, transition: { duration: 0.4 } }}
      className="group bg-white border border-neutral-200 rounded-3xl p-10 md:p-12 hover:border-neutral-900/30 hover:shadow-md transition-all duration-500 relative overflow-hidden"
    >
      <div className="text-6xl mb-8 text-neutral-300 transition-transform group-hover:scale-110 duration-700">
        {icon}
      </div>
      <h3 className="text-2xl md:text-3xl font-medium mb-4 text-neutral-900 tracking-tight">
        {title}
      </h3>
      <p className="text-neutral-600 text-sm md:text-base leading-relaxed">{desc}</p>
    </motion.div>
  );
}