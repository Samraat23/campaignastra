import Link from "next/link";
import { notFound } from "next/navigation";

import FadeInUp from "@/components/motion/FadeInUp";
import Newsletter from "@/components/sections/Newsletter";
import { IconArrowRight, IconClock } from "@/components/ui/Icons";

import blogsData from "@/data/blogs.json";
import homeData from "@/data/home.json";

const GRADIENTS = {
  "sky-lavender": "linear-gradient(135deg,var(--color-sky),var(--color-lavender))",
  "lavender-sky": "linear-gradient(135deg,var(--color-lavender),var(--color-sky))",
  "sky-slate": "linear-gradient(135deg,var(--color-sky-light),var(--color-slate-soft))",
  "lavender-slate": "linear-gradient(135deg,var(--color-lavender-light),var(--color-slate-soft))",
  "slate-sky": "linear-gradient(135deg,var(--color-slate-soft),var(--color-sky))",
};

export function generateStaticParams() {
  return blogsData.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogsData.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = blogsData.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedPosts = blogsData
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <article className="pb-20 pt-40 sm:pt-48">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-soft">
            <Link href="/blog" className="focus-ring hover:text-sky">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate">{post.category}</span>
          </nav>

          <FadeInUp>
            <span className="w-fit rounded-full bg-mist px-3 py-1 text-xs font-semibold text-sky">
              {post.category}
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-slate sm:text-4xl md:text-[2.75rem]">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-soft">
              <span className="font-medium text-slate">{post.author}</span>
              <span aria-hidden="true">&bull;</span>
              <time dateTime={post.date}>{formattedDate}</time>
              <span aria-hidden="true">&bull;</span>
              <span className="flex items-center gap-1.5">
                <IconClock width={14} height={14} />
                {post.readingTime}
              </span>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <div
              className="mt-10 h-56 w-full rounded-[2rem] sm:h-72"
              style={{ backgroundImage: GRADIENTS[post.coverGradient] || GRADIENTS["sky-lavender"] }}
            />
          </FadeInUp>

          <FadeInUp delay={0.15} className="mt-10 flex flex-col gap-6">
            {post.content.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-slate-soft sm:text-lg">
                {paragraph}
              </p>
            ))}
          </FadeInUp>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-slate/8 pt-8">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate/10 px-3 py-1 text-xs font-medium text-slate-soft"
              >
                #{tag}
              </span>
            ))}
          </div>

          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-lg font-semibold text-slate">More on {post.category}</h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="focus-ring group glass-panel flex flex-col gap-2 rounded-2xl p-5 shadow-glass"
                  >
                    <h3 className="text-sm font-semibold text-slate">{related.title}</h3>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-sky">
                      Read the post
                      <IconArrowRight
                        width={12}
                        height={12}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <Newsletter data={homeData.newsletter} />
    </>
  );
}
