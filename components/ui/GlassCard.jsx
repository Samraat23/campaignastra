"use client";

import { motion } from "framer-motion";

/**
 * Rounded, translucent glassmorphism card with a soft hover lift.
 */
export default function GlassCard({ children, className = "", hover = true, ...rest }) {
  return (
    <motion.div
      className={`glass-panel rounded-3xl shadow-glass ${className}`}
      whileHover={hover ? { y: -6, boxShadow: "0 30px 60px -25px rgba(59,130,246,0.35)" } : undefined}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
