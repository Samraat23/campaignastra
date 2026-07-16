"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import { IconArrowRight, SERVICE_ICON_MAP } from "@/components/ui/Icons";

export default function ServicesGrid({ services }) {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          headline="Eight disciplines. One accountable team."
          copy="Every service below is staffed by senior specialists who work together on your project, not a hand-off chain between departments."
          className="mb-14"
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = SERVICE_ICON_MAP[service.icon];
            return (
              <motion.div key={service.slug} variants={staggerItem}>
                <Link href={`/services/${service.slug}`} className="focus-ring group block h-full">
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-panel flex h-full flex-col gap-4 rounded-3xl p-6 shadow-glass"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] text-white">
                      {Icon && <Icon width={22} height={22} />}
                    </span>
                    <h3 className="text-lg font-semibold text-slate">{service.title}</h3>
                    <p className="flex-1 text-sm leading-relaxed text-slate-soft">
                      {service.shortDescription}
                    </p>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-sky">
                      Learn more
                      <IconArrowRight
                        width={15}
                        height={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
