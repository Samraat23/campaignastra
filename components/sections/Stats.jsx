"use client";

import { motion } from "framer-motion";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function Stats({ data }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {data.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="glass-panel rounded-3xl p-6 text-center sm:p-8"
            >
              <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-slate-soft">{stat.label}</p>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
