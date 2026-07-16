import FadeInUp from "@/components/motion/FadeInUp";
import Button from "@/components/ui/Button";

export default function ContactCta({ data }) {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="relative overflow-hidden rounded-[2.5rem] bg-slate px-8 py-16 text-center sm:px-16">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-lavender/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative mx-auto max-w-xl text-2xl font-semibold text-white sm:text-3xl md:text-4xl">
            {data.headline}
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
            {data.copy}
          </p>
          <div className="relative mt-8 flex justify-center">
            <Button href={data.cta.href} variant="gradient" size="lg">
              {data.cta.label}
            </Button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
