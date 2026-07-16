import FadeInUp from "@/components/motion/FadeInUp";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ServiceWorkflow({ workflow }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="How we work" headline="The process, step by step" className="mb-14" />
        <div className="flex flex-col gap-2">
          {workflow.map((step, index) => (
            <FadeInUp key={step.title} delay={index * 0.06} className="flex gap-6">
              <div className="flex flex-col items-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] text-sm font-bold text-white">
                  {index + 1}
                </span>
                {index !== workflow.length - 1 && <span className="mt-1 w-px flex-1 bg-slate/10" />}
              </div>
              <div className="pb-10">
                <h3 className="text-lg font-semibold text-slate">{step.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-soft">{step.description}</p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
