import Link from "next/link";
import FadeInUp from "@/components/motion/FadeInUp";
import Badge from "@/components/ui/Badge";
import Newsletter from "@/components/sections/Newsletter";

import blogsData from "@/data/blogs.json";
import homeData from "@/data/home.json";

export const metadata = {
  title: "Blog",
  description:
    "Practical field notes on web design, SEO, product, and growth marketing from the team at Nimbus Digital.",
};

const POSTS_PER_PAGE = 4;

const GRADIENTS = {
  "sky-lavender": "linear-gradient(135deg,var(--color-sky),var(--color-lavender))",
  "lavender-sky": "linear-gradient(135deg,var(--color-lavender),var(--color-sky))",
  "sky-slate": "linear-gradient(135deg,var(--color-sky-light),var(--color-slate-soft))",
  "lavender-slate": "linear-gradient(135deg,var(--color-lavender-light),var(--color-slate-soft))",
  "slate-sky": "linear-gradient(135deg,var(--color-slate-soft),var(--color-sky))",
};

export default async function BlogPage({ searchParams }) {
  const resolvedParams = (await searchParams) ?? {};
  const activeCategory = resolvedParams.category || "All";
  const currentPage = Math.max(1, Number(resolvedParams.page) || 1);

  const categories = ["All", ...new Set(blogsData.map((post) => post.category))];

  const filteredPosts =
    activeCategory === "All"
      ? blogsData
      : blogsData.filter((post) => post.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const buildHref = (category, page) => {
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-40 sm:pt-48">
        <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-50" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col items-center gap-6">
            <Badge>The Nimbus Blog</Badge>
            <h1 className="text-4xl font-bold leading-tight text-slate sm:text-5xl">
              Field notes on marketing, product, and growth
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-soft">
              Practical writing from the people doing the work. No gated whitepapers, no filler.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Link
                key={category}
                href={buildHref(category, 1)}
                className={`focus-ring rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  category === activeCategory
                    ? "bg-slate text-white"
                    : "bg-white text-slate-soft hover:bg-mist hover:text-sky"
                }`}
              >
                {category}
              </Link>
            ))}
          </div>

          {paginatedPosts.length === 0 ? (
            <p className="text-center text-slate-soft">No posts in this category yet.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
              {paginatedPosts.map((post, index) => (
                <FadeInUp key={post.slug} delay={index * 0.06}>
                  <Link href={`/blog/${post.slug}`} className="focus-ring group block h-full">
                    <article className="glass-panel flex h-full flex-col overflow-hidden rounded-3xl shadow-glass transition-transform duration-300 group-hover:-translate-y-1.5 sm:flex-row">
                      <div
                        className="h-40 w-full shrink-0 sm:h-auto sm:w-48"
                        style={{
                          backgroundImage: GRADIENTS[post.coverGradient] || GRADIENTS["sky-lavender"],
                        }}
                      />
                      <div className="flex flex-1 flex-col gap-3 p-6">
                        <span className="w-fit rounded-full bg-mist px-3 py-1 text-xs font-semibold text-sky">
                          {post.category}
                        </span>
                        <h2 className="text-lg font-semibold leading-snug text-slate">{post.title}</h2>
                        <p className="flex-1 text-sm leading-relaxed text-slate-soft line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="mt-2 flex items-center justify-between text-xs text-slate-soft">
                          <span>{post.author}</span>
                          <span>{post.readingTime}</span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </FadeInUp>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-14 flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => {
                const page = i + 1;
                return (
                  <Link
                    key={page}
                    href={buildHref(activeCategory, page)}
                    className={`focus-ring flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors duration-200 ${
                      page === safePage
                        ? "bg-slate text-white"
                        : "bg-white text-slate-soft hover:bg-mist hover:text-sky"
                    }`}
                  >
                    {page}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Newsletter data={homeData.newsletter} />
    </>
  );
}
