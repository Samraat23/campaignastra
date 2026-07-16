import Link from "next/link";
import FadeInUp from "@/components/motion/FadeInUp";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { SERVICE_ICON_MAP, IconCheck } from "@/components/ui/Icons";

export default function ServiceHero({ service }) {
  const Icon = SERVICE_ICON_MAP[service.icon];

  return (
    <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
      <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-soft">
          <Link href="/services" className="focus-ring hover:text-sky">
            Services
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate">{service.title}</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <FadeInUp className="flex flex-col items-start gap-6">
            <Badge>{service.title}</Badge>
            <h1 className="text-3xl font-bold leading-tight text-slate sm:text-4xl md:text-5xl">
              {service.heroHeadline}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-soft">{service.heroSubcopy}</p>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact" variant="gradient" size="lg">
                Get a Free Quote
              </Button>
              <Button href="#faq" variant="secondary" size="lg" icon={false}>
                View FAQ
              </Button>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.15} className="relative mx-auto w-full max-w-sm">
            <div className="glass-panel animate-float rounded-[2rem] p-8 text-center shadow-soft">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] text-white">
                {Icon && <Icon width={28} height={28} />}
              </span>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-soft">
                Included with every engagement
              </p>
              <ul className="mt-4 flex flex-col gap-2.5 text-left text-sm text-slate">
                {service.benefits.slice(0, 3).map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-sky">
                      <IconCheck width={11} height={11} />
                    </span>
                    {benefit.title}
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
