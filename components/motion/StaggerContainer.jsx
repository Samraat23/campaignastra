"use client";

import { motion } from "framer-motion";

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Wraps a list of children and staggers their entrance animation.
 * Direct children should use `staggerItem` (exported above) as their `variants`.
 */
export default function StaggerContainer({
  children,
  className,
  staggerDelay = 0.12,
  viewportAmount = 0.2,
  as = "div",
}) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: viewportAmount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </MotionTag>
  );
}
