import FadeInUp from "@/components/motion/FadeInUp";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { IconCheck } from "@/components/ui/Icons";

export default function About({ data }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <FadeInUp className="relative order-2 lg:order-1">
          <div className="relative mx-auto aspect-square max-w-md rounded-[2.5rem] bg-[linear-gradient(135deg,rgba(59,130,246,0.15),rgba(167,139,250,0.25))] p-8">
            <div className="glass-panel absolute left-6 top-10 w-40 rounded-2xl p-4 shadow-soft sm:left-10">
              <p className="text-xs font-medium text-slate-soft">Founded</p>
              <p className="mt-1 text-lg font-bold text-slate">2016</p>
            </div>
            <div className="glass-panel absolute bottom-10 right-4 w-44 rounded-2xl p-4 shadow-soft sm:right-8">
              <p className="text-xs font-medium text-slate-soft">Studio size</p>
              <p className="mt-1 text-lg font-bold text-slate">42 people</p>
            </div>
            <div className="glass-panel flex h-full w-full items-center justify-center rounded-[2rem]">
              <span className="font-display text-6xl font-bold text-gradient">N</span>
            </div>
          </div>
        </FadeInUp>

        <div className="order-1 flex flex-col items-start gap-6 lg:order-2">
          <SectionHeading eyebrow={data.eyebrow} headline={data.headline} align="left" />
          <p className="text-base leading-relaxed text-slate-soft sm:text-lg">{data.copy}</p>
          <ul className="flex flex-col gap-3">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-slate sm:text-base">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-sky">
                  <IconCheck width={13} height={13} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Button href={data.cta.href} variant="secondary">
            {data.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
