"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowRight } from "./Icons";

const VARIANTS = {
  primary:
    "bg-slate text-white shadow-soft hover:shadow-[0_25px_50px_-18px_rgba(59,130,246,0.45)]",
  secondary:
    "bg-white text-slate border border-slate/10 hover:border-sky/40 shadow-glass",
  ghost: "bg-transparent text-slate hover:bg-slate/5",
  gradient:
    "text-white bg-[linear-gradient(90deg,var(--color-sky),var(--color-lavender))] shadow-soft",
};

const SIZES = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-base",
};

// Declared once, outside the component, so Framer Motion doesn't recreate
// a fresh wrapped component (and reset its state) on every render.
const MotionLink = motion.create(Link);

/**
 * Pill-shaped call-to-action button. Renders a Next.js <Link> when `href`
 * is provided, otherwise a <button>.
 */
export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  icon = true,
  className = "",
  type = "button",
  onClick,
  ...rest
}) {
  const classes = `focus-ring group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <IconArrowRight
          width={16}
          height={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  const motionProps = {
    className: classes,
    whileHover: { y: -2 },
    whileTap: { scale: 0.97 },
    ...rest,
  };

  if (href) {
    return (
      <MotionLink href={href} onClick={onClick} {...motionProps}>
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} {...motionProps}>
      {content}
    </motion.button>
  );
}
