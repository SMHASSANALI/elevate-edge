 "use client";

import { motion } from "motion/react";
import Button from "./Button";

const heading = "Scale without burning out your operators.";

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.18,
    },
  },
};

const wordVariants = {
  hidden: { y: "120%", opacity: 0.3 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

export default function Hero() {
  const words = heading.split(" ");

  return (
    <section
      data-scroll-section
      className="relative min-h-[88vh] flex items-center px-6 md:px-12 lg:px-24 pt-28 pb-20"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          className="absolute -top-40 -right-32 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl"
          data-scroll
          data-scroll-speed="1.2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          className="absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-neutral-300/40 blur-3xl"
          data-scroll
          data-scroll-speed="0.7"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.1 }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.6fr,1fr]">
        {/* Copy column */}
        <div>
          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-4 py-1 text-xs uppercase tracking-[0.28em] text-neutral-500 backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Fractional ops partner{" "}
            <span className="h-1 w-6 rounded-full bg-neutral-900" />
          </motion.p>

          <motion.h1
            className="mt-8 text-balance font-space text-4xl leading-tight tracking-tight text-neutral-900 md:text-6xl lg:text-7xl"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.7 }}
          >
            {words.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-2 inline-block overflow-hidden align-bottom"
              >
                <motion.span
                  variants={wordVariants}
                  className={`inline-block ${
                    word === "burning" || word === "out"
                      ? "relative"
                      : ""
                  }`}
                >
                  {word}
                  {(word === "burning" || word === "out") && (
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2 translate-y-1 rounded-full bg-neutral-900/5" />
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            We design scalable operating systems for founder-led teams. Less
            chaos in Slack, more predictable growth. Every lever mapped, every
            workflow owned, every metric visible.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.6 }}
          >
            <Button className="px-8 py-3 text-sm md:text-base">
              Book a strategy call
            </Button>
            <button className="group inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900">
              <span className="relative">
                See how the process works
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-neutral-400 transition-transform duration-300 group-hover:scale-x-100" />
              </span>
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-[11px]
                group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white transition-colors"
              >
                ↗
              </span>
            </button>
          </motion.div>

          <motion.div
            className="mt-10 grid gap-6 text-xs text-neutral-500 sm:grid-cols-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <div className="border-l border-neutral-200 pl-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-500">
                Operator hours returned
              </p>
              <p className="mt-2 text-lg font-medium text-neutral-900">
                2,400+
                <span className="ml-1 text-xs text-emerald-600">/ year</span>
              </p>
            </div>
            <div className="border-l border-neutral-200 pl-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-500">
                Average revenue lift
              </p>
              <p className="mt-2 text-lg font-medium text-neutral-900">
                18%
                <span className="ml-1 text-xs text-emerald-600">
                  in 6 months
                </span>
              </p>
            </div>
            <div className="border-l border-neutral-200 pl-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-neutral-500">
                Engagement length
              </p>
              <p className="mt-2 text-lg font-medium text-neutral-900">
                3–9 months
                <span className="ml-1 text-xs text-neutral-500">fractional</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Visual column */}
        <div className="relative">
          <motion.div
            data-scroll
            data-scroll-speed="0.3"
            className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white px-6 py-6 shadow-sm backdrop-blur-xl"
            initial={{ opacity: 0, y: 0, rotateX: 6 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between text-xs text-neutral-500">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em]">
                Today&apos;s signal
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/5 px-2 py-0.5 text-[10px] text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Stable systems
              </span>
            </div>

            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-900 px-4 py-4 text-neutral-100">
                <div className="flex items-center justify-between text-[11px] text-neutral-200/80">
                  <span>Decision latency</span>
                  <span className="text-emerald-300">–41%</span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-700">
                  <motion.div
                    className="h-full rounded-full bg-linear-to-r from-neutral-100 via-neutral-400 to-neutral-100"
                    initial={{ width: "0%" }}
                    animate={{ width: "72%" }}
                    transition={{
                      delay: 1,
                      duration: 1.2,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px] text-neutral-500">
                <div className="rounded-2xl border border-neutral-200 bg-white px-3 py-3">
                  <p className="text-xs text-neutral-500">Playbooks shipped</p>
                  <p className="mt-1 text-lg font-semibold text-neutral-900">
                    24
                  </p>
                  <p className="mt-0.5 text-[10px] text-emerald-700">
                    6 live, 18 automated
                  </p>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white px-3 py-3">
                  <p className="text-xs text-neutral-500">Ops debt removed</p>
                  <p className="mt-1 text-lg font-semibold text-neutral-900">
                    73%
                  </p>
                  <p className="mt-0.5 text-[10px] text-neutral-500">
                    workflows de-fragmented
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            data-scroll
            data-scroll-speed="0.5"
            className="pointer-events-none absolute -bottom-10 -right-6 hidden w-40 rotate-2 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-[11px] text-neutral-600 shadow-md shadow-neutral-900/10 sm:block"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Snapshot
            </p>
            <p className="mt-2 text-xs text-neutral-800">
              <span className="text-emerald-700">4 teams</span> aligned around a
              single operating system.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}