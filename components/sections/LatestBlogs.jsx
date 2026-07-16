"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

const GRADIENTS = {
  "sky-lavender": "linear-gradient(135deg,var(--color-sky),var(--color-lavender))",
  "lavender-sky": "linear-gradient(135deg,var(--color-lavender),var(--color-sky))",
  "sky-slate": "linear-gradient(135deg,var(--color-sky-light),var(--color-slate-soft))",
  "lavender-slate": "linear-gradient(135deg,var(--color-lavender-light),var(--color-slate-soft))",
  "slate-sky": "linear-gradient(135deg,var(--color-slate-soft),var(--color-sky))",
};

export default function LatestBlogs({ posts }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From the blog"
          headline="Field notes on marketing, product, and growth"
          copy="Practical writing from the people doing the work — no gated whitepapers, no filler."
          className="mb-14"
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <motion.div key={post.slug} variants={staggerItem}>
              <Link href={`/blog/${post.slug}`} className="focus-ring group block h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl shadow-glass"
                >
                  <div
                    className="h-40 w-full"
                    style={{ backgroundImage: GRADIENTS[post.coverGradient] || GRADIENTS["sky-lavender"] }}
                  />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <span className="w-fit rounded-full bg-mist px-3 py-1 text-xs font-semibold text-sky">
                      {post.category}
                    </span>
                    <h3 className="text-lg font-semibold leading-snug text-slate">{post.title}</h3>
                    <p className="flex-1 text-sm leading-relaxed text-slate-soft line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-soft">
                      <span>{post.author}</span>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>
                </motion.article>
              </Link>
            </motion.div>
          ))}
        </StaggerContainer>

        <div className="mt-12 flex justify-center">
          <Button href="/blog" variant="secondary">
            Read more from the blog
          </Button>
        </div>
      </div>
    </section>
  );
}
