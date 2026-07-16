import FadeInUp from "@/components/motion/FadeInUp";
import Badge from "@/components/ui/Badge";
import ServicesGrid from "@/components/sections/ServicesGrid";
import Faq from "@/components/sections/Faq";
import ContactCta from "@/components/sections/ContactCta";

import servicesData from "@/data/services.json";
import homeData from "@/data/home.json";
import faqData from "@/data/faq.json";

export const metadata = {
  title: "Services",
  description:
    "Website design, mobile apps, SEO, email marketing, social media, custom software, WordPress, and UI/UX design — all under one accountable team.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-40 sm:pt-48">
        <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-50" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col items-center gap-6">
            <Badge>Services</Badge>
            <h1 className="text-4xl font-bold leading-tight text-slate sm:text-5xl">
              Everything you need to launch, grow, and keep growing.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-soft">
              Eight disciplines, one team that actually talks to each other. Mix and match what
              you need, or lean on us for the whole thing.
            </p>
          </FadeInUp>
        </div>
      </section>

      <ServicesGrid services={servicesData} />

      <Faq
        eyebrow="Common questions"
        headline="Questions we hear before kickoff"
        items={faqData}
      />

      <ContactCta data={homeData.contactCta} />
    </>
  );
}
