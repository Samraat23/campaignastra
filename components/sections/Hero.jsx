"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { IconArrowRight, IconChart, IconCheck } from "@/components/ui/Icons";

export default function Hero({ data }) {
  const { eyebrow, headline, subcopy, primaryCta, secondaryCta, trustLine } = data;

  return (
    <section className="relative overflow-hidden pb-20 pt-40 sm:pb-28 sm:pt-48">
      <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10" />
      <div
        className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-lavender/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-40 -z-10 h-96 w-96 rounded-full bg-sky/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-6"
        >
          <Badge>{eyebrow}</Badge>
          <h1 className="text-4xl font-bold leading-[1.08] text-slate sm:text-5xl md:text-6xl">
            {headline.split(" ").map((word, i) =>
              i === 1 || i === 2 ? (
                <span key={i} className="text-gradient">
                  {word}{" "}
                </span>
              ) : (
                <span key={i}>{word} </span>
              )
            )}
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-slate-soft">{subcopy}</p>

          <div className="flex flex-wrap items-center gap-4">
            <Button href={primaryCta.href} size="lg" variant="gradient">
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} size="lg" variant="secondary">
              {secondaryCta.label}
            </Button>
          </div>

          <div className="mt-2 flex items-center gap-3 text-sm text-slate-soft">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mist text-sky">
              <IconCheck width={14} height={14} />
            </span>
            {trustLine}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="animate-float relative">
            <div className="glass-panel rounded-[2rem] p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-soft">
                    Campaign performance
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate">+248%</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] text-white">
                  <IconChart width={20} height={20} />
                </span>
              </div>

              <div className="mt-6 flex items-end gap-2">
                {[38, 55, 42, 70, 60, 88, 76].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full rounded-full bg-[linear-gradient(180deg,var(--color-sky-light),var(--color-sky))]"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="mt-6 h-px w-full bg-slate/8" />
              <div className="mt-4 flex items-center justify-between text-xs text-slate-soft">
                <span>Q1</span>
                <span>Q2</span>
                <span>Q3</span>
                <span>Q4</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="glass-panel absolute -left-8 -top-6 hidden w-48 rounded-2xl p-4 shadow-soft sm:block"
            >
              <p className="text-xs font-medium text-slate-soft">Active projects</p>
              <p className="mt-1 text-xl font-bold text-slate">18</p>
              <div className="mt-3 flex -space-x-2">
                {["S", "M", "K", "D"].map((letter) => (
                  <span
                    key={letter}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-lavender-light text-[11px] font-semibold text-slate"
                  >
                    {letter}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="glass-panel absolute -bottom-8 -right-4 hidden w-52 rounded-2xl p-4 shadow-soft sm:block"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <IconCheck width={14} height={14} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate">Site launched</p>
                  <p className="text-[11px] text-slate-soft">Fieldnote — 6 weeks</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-16 hidden justify-center sm:flex"
      >
        <Link
          href="#trusted-by"
          className="focus-ring flex flex-col items-center gap-2 text-xs font-medium text-slate-soft"
        >
          Scroll to explore
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="flex h-8 w-5 items-start justify-center rounded-full border border-slate/20 p-1"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky" />
          </motion.span>
        </Link>
      </motion.div>
    </section>
  );
}
