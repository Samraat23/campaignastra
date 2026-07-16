"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

const GRADIENTS = [
  "linear-gradient(135deg,var(--color-sky),var(--color-lavender))",
  "linear-gradient(135deg,var(--color-lavender),var(--color-sky-light))",
  "linear-gradient(135deg,var(--color-sky-light),var(--color-lavender-light))",
];

/**
 * Full team roster grid used on the /team index page.
 */
export default function TeamGrid({ team }) {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <motion.div key={member.slug} variants={staggerItem}>
              <Link href={`/team/${member.slug}`} className="focus-ring group block h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl shadow-glass"
                >
                  <div
                    className="flex h-36 items-center justify-center text-2xl font-bold text-white"
                    style={{ backgroundImage: GRADIENTS[index % GRADIENTS.length] }}
                  >
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <h2 className="text-lg font-semibold text-slate">{member.name}</h2>
                    <p className="text-sm font-medium text-sky">{member.role}</p>
                    <span className="w-fit rounded-full bg-mist px-3 py-1 text-xs font-medium text-slate-soft">
                      {member.department}
                    </span>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-soft line-clamp-3">
                      {member.bio}
                    </p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
