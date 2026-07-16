import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconArrowRight, SERVICE_ICON_MAP } from "@/components/ui/Icons";

export default function RelatedServices({ services }) {
  if (!services.length) return null;

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Pairs well with" headline="Related services" className="mb-12" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = SERVICE_ICON_MAP[service.icon];
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="focus-ring group glass-panel flex flex-col gap-4 rounded-3xl p-6 shadow-glass transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mist text-sky">
                  {Icon && <Icon width={20} height={20} />}
                </span>
                <h3 className="text-base font-semibold text-slate">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-soft">{service.shortDescription}</p>
                <span className="mt-auto flex items-center gap-1.5 text-sm font-semibold text-sky">
                  Explore service
                  <IconArrowRight
                    width={14}
                    height={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
