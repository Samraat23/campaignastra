import FadeInUp from "@/components/motion/FadeInUp";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ServiceTechnologies({ technologies }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Under the hood"
          headline="Tools & technologies we reach for"
          className="mb-10"
        />
        <FadeInUp className="flex flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate/10 bg-white px-5 py-2.5 text-sm font-medium text-slate shadow-[0_10px_30px_-20px_rgba(30,36,51,0.2)]"
            >
              {tech}
            </span>
          ))}
        </FadeInUp>
      </div>
    </section>
  );
}
