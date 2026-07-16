"use client";

import { useState } from "react";
import FadeInUp from "@/components/motion/FadeInUp";
import { IconArrowRight, IconCheck } from "@/components/ui/Icons";

export default function Newsletter({ data }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="glass-panel relative overflow-hidden rounded-[2.5rem] px-8 py-14 text-center shadow-soft sm:px-16">
          <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-30" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">{data.eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-xl text-2xl font-semibold text-slate sm:text-3xl">
            {data.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-soft sm:text-base">
            {data.copy}
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-slate shadow-glass">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                <IconCheck width={13} height={13} />
              </span>
              You&apos;re on the list — welcome aboard.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@company.com"
                className="focus-ring w-full min-w-0 rounded-full border border-slate/12 bg-white px-5 py-3 text-sm text-slate placeholder:text-slate-soft/70"
              />
              <button
                type="submit"
                className="focus-ring group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-slate px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                {data.cta}
                <IconArrowRight
                  width={15}
                  height={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          )}
        </FadeInUp>
      </div>
    </section>
  );
}
