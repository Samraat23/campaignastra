"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconArrowRight, IconQuote, IconStar } from "@/components/ui/Icons";

export default function Testimonials({ testimonials }) {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = () => {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const current = testimonials[index];

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client stories"
          headline="Don't take our word for it"
          className="mb-14"
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel rounded-[2rem] p-8 text-center shadow-soft sm:p-12"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mist text-sky">
                <IconQuote width={20} height={16} />
              </span>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="mt-6 flex justify-center gap-1 text-sky">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} width={16} height={16} filled={i < current.rating} />
                ))}
              </div>
              <p className="mt-4 font-semibold text-slate">{current.name}</p>
              <p className="text-sm text-slate-soft">
                {current.role}, {current.company}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-mist text-slate transition-colors hover:bg-sky hover:text-white"
            >
              <IconArrowRight width={16} height={16} className="rotate-180" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-sky" : "w-2 bg-slate/15"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-mist text-slate transition-colors hover:bg-sky hover:text-white"
            >
              <IconArrowRight width={16} height={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
