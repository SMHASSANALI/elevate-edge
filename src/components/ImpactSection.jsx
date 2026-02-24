"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function ImpactSection() {
  return (
    <section
      data-scroll-section
      className="px-6 py-24 md:px-8 md:py-32 bg-white"
    >
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.4fr,1fr] items-start">
        <div className="space-y-6">
          <motion.p
            className="text-xs uppercase tracking-[0.3em] text-neutral-500"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
          >
            What this looks like in practice
          </motion.p>

          <motion.h2
            className="font-space text-3xl md:text-4xl lg:text-5xl tracking-tight text-neutral-900"
            initial={{ opacity: 0.3, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          >
            A calmer week for your operators, and clearer signals for you.
          </motion.h2>

          <motion.p
            className="max-w-xl text-sm md:text-base text-neutral-600"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            We collapse scattered docs, dashboards, and Slack threads into a
            small number of rituals and views. Instead of chasing status, your
            team ships, reviews, and learns on a steady rhythm.
          </motion.p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-neutral-200 bg-[#f9f7f1] px-4 py-4 text-xs text-neutral-600"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                Mondays
              </p>
              <p className="mt-2 text-sm">
                One crisp operating review instead of three overlapping status
                calls. Everyone sees the same numbers.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="rounded-2xl border border-neutral-200 bg-[#f9f7f1] px-4 py-4 text-xs text-neutral-600"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-400">
                The rest of the week
              </p>
              <p className="mt-2 text-sm">
                Playbooks, owners, and SLAs are clear enough that your operators
                can make decisions without pulling you into every thread.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="relative grid gap-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="relative aspect-4/3 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-900"
          >
            <Image
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80"
              alt="Team collaborating in front of large screens"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 420px, 100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex flex-col gap-1 text-xs text-neutral-100">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-neutral-200">
                Ops room, week 8
              </p>
              <p className="text-sm leading-relaxed">
                One screen for pipeline, one for ops debt, one for experiments.
                Nothing else.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.19, 1, 0.22, 1] }}
            className="relative ml-auto w-3/4 max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm"
          >
            <Image
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=700&q=80"
              alt="Closeup of team members in discussion"
              width={600}
              height={400}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 text-[11px] text-neutral-100">
              <p className="font-mono uppercase tracking-[0.22em] text-neutral-200">
                Fewer fire drills
              </p>
              <p className="mt-1">
                Operators spend more time designing systems and less time
                patching them.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}