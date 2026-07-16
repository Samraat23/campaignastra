"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

export default function ServiceFeatures({ features }) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-30" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Core features" headline="What's inside the build" className="mb-12" />
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={staggerItem}
              className="glass-panel rounded-3xl p-6 shadow-glass"
            >
              <span className="font-display text-3xl font-bold text-gradient">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-soft">{feature.description}</p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
