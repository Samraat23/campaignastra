import MarqueeRow from "@/components/ui/MarqueeRow";
import FadeInUp from "@/components/motion/FadeInUp";

export default function TrustedLogos({ data }) {
  return (
    <section id="trusted-by" className="border-y border-slate/8 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-soft">
            {data.label}
          </p>
        </FadeInUp>
        <div className="[mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <MarqueeRow
            items={data.logos}
            renderItem={(logo) => (
              <span className="font-display text-xl font-bold text-slate/30 sm:text-2xl">{logo}</span>
            )}
          />
        </div>
      </div>
    </section>
  );
}
