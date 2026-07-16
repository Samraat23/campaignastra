import Link from "next/link";
import { notFound } from "next/navigation";

import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";
import {
  IconArrowRight,
  IconDribbble,
  IconGithub,
  IconLinkedin,
  IconTwitter,
} from "@/components/ui/Icons";

import teamData from "@/data/team.json";
import homeData from "@/data/home.json";

const GRADIENTS = [
  "linear-gradient(135deg,var(--color-sky),var(--color-lavender))",
  "linear-gradient(135deg,var(--color-lavender),var(--color-sky-light))",
  "linear-gradient(135deg,var(--color-sky-light),var(--color-lavender-light))",
];

const SOCIAL_ICONS = {
  linkedin: IconLinkedin,
  twitter: IconTwitter,
  dribbble: IconDribbble,
  github: IconGithub,
};

export function generateStaticParams() {
  return teamData.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const member = teamData.find((m) => m.slug === slug);
  if (!member) return {};

  return {
    title: member.name,
    description: `${member.name}, ${member.role} at Nimbus Digital. ${member.bio}`,
  };
}

export default async function TeamDetailPage({ params }) {
  const { slug } = await params;
  const index = teamData.findIndex((m) => m.slug === slug);
  if (index === -1) notFound();
  const member = teamData[index];

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-40" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-soft">
            <Link href="/team" className="focus-ring hover:text-sky">
              Team
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate">{member.name}</span>
          </nav>

          <FadeInUp className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
            <div
              className="flex h-28 w-28 shrink-0 items-center justify-center rounded-[2rem] text-3xl font-bold text-white shadow-soft"
              style={{ backgroundImage: GRADIENTS[index % GRADIENTS.length] }}
            >
              {member.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate sm:text-4xl">{member.name}</h1>
              <p className="mt-2 text-lg font-medium text-sky">{member.role}</p>
              <p className="mt-1 text-sm text-slate-soft">
                {member.department} &bull; {member.experience}
              </p>
              <div className="mt-4 flex justify-center gap-3 sm:justify-start">
                {Object.entries(member.social).map(([key, href]) => {
                  const Icon = SOCIAL_ICONS[key];
                  if (!Icon) return null;
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on ${key}`}
                      className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-mist text-slate-soft transition-colors hover:bg-sky hover:text-white"
                    >
                      <Icon width={16} height={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="mt-12">
            <p className="text-base leading-relaxed text-slate-soft sm:text-lg">{member.bio}</p>
          </FadeInUp>

          <FadeInUp delay={0.15} className="mt-10">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-soft">
              Focus areas
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate/10 bg-white px-4 py-2 text-sm font-medium text-slate"
                >
                  {skill}
                </span>
              ))}
            </div>
          </FadeInUp>

          <div className="mt-14 border-t border-slate/8 pt-8">
            <Link href="/team" className="focus-ring group inline-flex items-center gap-2 text-sm font-semibold text-sky">
              <IconArrowRight width={16} height={16} className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to the full team
            </Link>
          </div>
        </div>
      </section>

      <ContactCta data={homeData.contactCta} />
    </>
  );
}
