import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-32 text-center">
      <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto max-w-lg">
        <p className="font-display text-7xl font-bold text-gradient">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-slate sm:text-3xl">
          This page wandered off the roadmap.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-soft">
          The page you&apos;re looking for doesn&apos;t exist, moved, or never made it out of a
          sprint planning doc. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Back to homepage</Button>
          <Link
            href="/contact"
            className="focus-ring inline-flex items-center rounded-full border border-slate/10 px-6 py-3 text-sm font-medium text-slate transition-colors hover:border-sky/40"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
