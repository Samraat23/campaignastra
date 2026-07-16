import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";

export default function Faq({ eyebrow, headline, items }) {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} headline={headline} className="mb-12" />
        <Accordion items={items} />
      </div>
    </section>
  );
}
