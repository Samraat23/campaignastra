import { notFound } from "next/navigation";

import ServiceHero from "@/components/sections/ServiceHero";
import ServiceBenefits from "@/components/sections/ServiceBenefits";
import ServiceFeatures from "@/components/sections/ServiceFeatures";
import ServiceWorkflow from "@/components/sections/ServiceWorkflow";
import ServiceTechnologies from "@/components/sections/ServiceTechnologies";
import ServicePricingCta from "@/components/sections/ServicePricingCta";
import Faq from "@/components/sections/Faq";
import RelatedServices from "@/components/sections/RelatedServices";
import ContactCta from "@/components/sections/ContactCta";

import servicesData from "@/data/services.json";
import homeData from "@/data/home.json";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: service.title,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedServices = service.relatedSlugs
    .map((slug) => servicesData.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <>
      <ServiceHero service={service} />
      <ServiceBenefits benefits={service.benefits} />
      <ServiceFeatures features={service.features} />
      <ServiceWorkflow workflow={service.workflow} />
      <ServiceTechnologies technologies={service.technologies} />
      <ServicePricingCta pricingCta={service.pricingCta} />
      <div id="faq">
        <Faq eyebrow="FAQ" headline={`Questions about ${service.title.toLowerCase()}`} items={service.faq} />
      </div>
      <RelatedServices services={relatedServices} />
      <ContactCta data={homeData.contactCta} />
    </>
  );
}
