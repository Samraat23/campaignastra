"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

const INITIAL_GRADIENTS = [
  "linear-gradient(135deg,var(--color-sky),var(--color-lavender))",
  "linear-gradient(135deg,var(--color-lavender),var(--color-sky-light))",
  "linear-gradient(135deg,var(--color-sky-light),var(--color-lavender-light))",
];

export default function TeamPreview({ team }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The people"
          headline="Meet a few of the people behind the work"
          copy="Senior specialists across strategy, design, engineering, and growth — the same faces you'll work with from kickoff to launch."
          className="mb-14"
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.slice(0, 3).map((member, index) => (
            <motion.div key={member.slug} variants={staggerItem}>
              <Link href={`/team/${member.slug}`} className="focus-ring group block">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-panel overflow-hidden rounded-3xl shadow-glass"
                >
                  <div
                    className="flex h-40 items-center justify-center text-3xl font-bold text-white"
                    style={{ backgroundImage: INITIAL_GRADIENTS[index % INITIAL_GRADIENTS.length] }}
                  >
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-slate">{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-sky">{member.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-soft line-clamp-3">
                      {member.bio}
                    </p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>

        <div className="mt-12 flex justify-center">
          <Button href="/team" variant="secondary">
            Meet the full team
          </Button>
        </div>
      </div>
    </section>
  );
}
