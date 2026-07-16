"use client";

import { motion } from "framer-motion";

/**
 * Reveals a heading/paragraph with a soft blur-to-focus fade, once in view.
 */
export default function RevealText({ children, className, as = "div", delay = 0 }) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, filter: "blur(6px)", y: 16 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
