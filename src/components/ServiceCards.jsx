"use client";

import { motion } from "motion/react";

const SERVICES = [
  {
    title: "Operating System Design",
    desc: "We rebuild your operating model from the ground up—clear swimlanes, crisp rituals, and dashboards operators actually use.",
    icon: "⌘",
  },
  {
    title: "RevOps & GTM Spine",
    desc: "Tighten the loop from lead to renewal. No more mystery pipelines—just sober, predictable motion across teams.",
    icon: "∞",
  },
  {
    title: "Workflow Automation",
    desc: "Remove the rote work that quietly burns your team out. We turn your best playbooks into background automation.",
    icon: "⚡",
  },
  {
    title: "Leadership Enablement",
    desc: "We embed with your operators so they can own the system after we leave—no fragile dependency on consultants.",
    icon: "◆",
  },
];

export default function ServiceCards() {
  return (
    <section
      id="services"
      data-scroll-section
      className="border-y border-neutral-200 bg-[#f9f7f1] py-24 md:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:px-8">
        <div>
          <motion.p
            className="text-xs uppercase tracking-[0.3em] text-neutral-500"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
          >
            How we build calm systems
          </motion.p>
          <motion.h2
            className="mt-4 max-w-xl font-space text-3xl md:text-4xl lg:text-5xl tracking-tight text-neutral-900"
            initial={{ opacity: 0.3, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          >
            Four levers we pull to make your operations feel boring—in the best
            way.
          </motion.h2>

          <div className="mt-10 border-t border-neutral-200">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  ease: [0.19, 1, 0.22, 1],
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.4, ease: [0.19, 1, 0.22, 1] },
                }}
                className="flex flex-col gap-3 border-b border-neutral-200 py-6 sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-neutral-400">
                  <span className="h-px w-6 bg-neutral-300" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xl text-neutral-300">{service.icon}</span>
                    <h3 className="font-space text-lg md:text-xl font-medium tracking-tight text-neutral-900">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm md:text-base leading-relaxed text-neutral-600">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}