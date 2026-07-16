"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import { SERVICE_ICON_MAP } from "@/components/ui/Icons";

export default function WhyChooseUs({ data }) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={data.eyebrow} headline={data.headline} className="mb-14" />

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item) => {
            const Icon = SERVICE_ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_-18px_rgba(30,36,51,0.15)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-sky">
                  {Icon && <Icon width={22} height={22} />}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-soft">{item.description}</p>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
