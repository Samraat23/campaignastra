import FadeInUp from "@/components/motion/FadeInUp";
import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Stats from "@/components/sections/Stats";
import TeamPreview from "@/components/sections/TeamPreview";
import ContactCta from "@/components/sections/ContactCta";
import Badge from "@/components/ui/Badge";

import siteData from "@/data/site.json";
import homeData from "@/data/home.json";
import teamData from "@/data/team.json";

export const metadata = {
  title: "About Us",
  description:
    "Nimbus Digital is a digital marketing and product studio founded in 2016. Meet the team and the values behind how we work.",
};

const VALUES = [
  {
    title: "Senior work, every time",
    description:
      "Every project is staffed with people who've solved this exact problem before — not a junior bench learning on your budget.",
  },
  {
    title: "Say the quiet part out loud",
    description:
      "If a timeline is at risk or a scope needs to change, you hear it from us the day we notice, not the week before launch.",
  },
  {
    title: "Build things that outlast us",
    description:
      "Documented, owned, and handed off cleanly. If we disappeared tomorrow, your team could still run everything we built.",
  },
  {
    title: "Fewer, better relationships",
    description:
      "We keep our client roster deliberately small so every team gets senior attention instead of a rotating account manager.",
  },
];

const TIMELINE = [
  { year: "2016", title: "Three freelancers, one studio", description: "Nimbus opens its doors in Austin with a single client and a shared conviction that agency work could be both excellent and honest." },
  { year: "2019", title: "The team grows past ten", description: "Word of mouth brings in enough steady work to bring on dedicated design and engineering leads for the first time." },
  { year: "2022", title: "Product engineering joins the roster", description: "Custom web application work becomes a full practice alongside marketing sites and campaigns." },
  { year: "2026", title: "42 people, 210+ projects shipped", description: "Still fixed-fee, still senior-only, still answering our own support inbox." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-50" />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col items-center gap-6">
            <Badge>About Nimbus</Badge>
            <h1 className="text-4xl font-bold leading-tight text-slate sm:text-5xl">
              A studio built to feel like part of your team.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-soft">
              {siteData.tagline} We started in 2016 with a simple bet: that clients would rather
              work with a small, senior team that tells them the truth than a big agency that
              hands them off to whoever&apos;s available.
            </p>
          </FadeInUp>
        </div>
      </section>

      <Stats data={homeData.stats} />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we believe"
            headline="The values that actually shape how we work"
            className="mb-14"
          />
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {VALUES.map((value) => (
              <GlassCard key={value.title} className="p-8">
                <h3 className="text-lg font-semibold text-slate">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-soft">{value.description}</p>
              </GlassCard>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our story" headline="A decade, in four chapters" className="mb-14" />
          <div className="flex flex-col gap-8">
            {TIMELINE.map((item, index) => (
              <FadeInUp key={item.year} delay={index * 0.08} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] text-sm font-bold text-white">
                    {item.year}
                  </span>
                  {index !== TIMELINE.length - 1 && <span className="mt-2 w-px flex-1 bg-slate/10" />}
                </div>
                <div className="pb-4">
                  <h3 className="text-lg font-semibold text-slate">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-soft">{item.description}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <TeamPreview team={teamData} />
      <ContactCta data={homeData.contactCta} />
    </>
  );
}
