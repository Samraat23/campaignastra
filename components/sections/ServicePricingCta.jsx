import FadeInUp from "@/components/motion/FadeInUp";
import Button from "@/components/ui/Button";

export default function ServicePricingCta({ pricingCta }) {
  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="flex flex-col items-center gap-6 rounded-[2.5rem] bg-[linear-gradient(120deg,var(--color-sky),var(--color-lavender))] px-8 py-14 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">{pricingCta.headline}</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
              {pricingCta.copy}
            </p>
          </div>
          <Button href="/contact" variant="secondary" size="lg" className="shrink-0">
            {pricingCta.ctaLabel}
          </Button>
        </FadeInUp>
      </div>
    </section>
  );
}
