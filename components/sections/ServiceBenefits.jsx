"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import { IconCheck } from "@/components/ui/Icons";

export default function ServiceBenefits({ benefits }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why it works"
          headline="What you actually get"
          align="left"
          className="mb-12 items-start"
        />
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={staggerItem}
              className="flex gap-4 rounded-3xl bg-white p-6 shadow-[0_10px_30px_-18px_rgba(30,36,51,0.15)]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-mist text-sky">
                <IconCheck width={16} height={16} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate">{benefit.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-soft">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
