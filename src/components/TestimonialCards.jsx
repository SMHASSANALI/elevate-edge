"use client";

import { motion } from "motion/react";
import TestimonialCard from "./ui/TestimonialCard.jsx";

const TESTIMONIALS = [
  {
    name: "Amira K.",
    role: "Founder, B2B SaaS",
    quote:
      "Within 90 days our ops went from a Slack firehose to a calm, visible system. Decisions are faster and my team finally trusts the numbers.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Jordan L.",
    role: "COO, Agency Collective",
    quote:
      "They didn’t just build dashboards. They rewired how our leaders think about constraints, which is the only reason the dashboards matter.",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Priya D.",
    role: "Head of Operations, Marketplace",
    quote:
      "Our standups are half the length and twice as useful. The operating cadence we built with Elevate Edge is now baked into how we ship.",
    image:
      "https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=400&q=80",
  },
];

export default function TestimonialCards() {
  return (
    <section
      data-scroll-section
      className="bg-linear-to-b from-transparent via-[#f3efe5] to-transparent py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              className="text-xs uppercase tracking-[0.3em] text-neutral-500"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              Proof, not promises
            </motion.p>
            <motion.h2
              className="mt-3 max-w-xl font-space text-3xl md:text-4xl lg:text-5xl tracking-tight text-neutral-900"
              initial={{ opacity: 0.3, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            >
              Operators who sleep better at night.
            </motion.h2>
          </div>

          <motion.p
            className="max-w-sm text-sm md:text-base text-neutral-600"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We ship work that lives on long after the engagement. Clean
            handoffs, internal champions, and documentation that people
            actually open.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, index) => (
            <TestimonialCard
              key={t.name}
              name={t.name}
              role={t.role}
              quote={t.quote}
              image={t.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}