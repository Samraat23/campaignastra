import FadeInUp from "@/components/motion/FadeInUp";
import Badge from "@/components/ui/Badge";
import ContactCta from "@/components/sections/ContactCta";
import TeamGrid from "@/components/sections/TeamGrid";

import teamData from "@/data/team.json";
import homeData from "@/data/home.json";

export const metadata = {
  title: "Our Team",
  description:
    "Meet the senior strategists, designers, and engineers behind every Nimbus Digital engagement.",
};

export default function TeamPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-40 sm:pt-48">
        <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-50" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col items-center gap-6">
            <Badge>Our Team</Badge>
            <h1 className="text-4xl font-bold leading-tight text-slate sm:text-5xl">
              The people you&apos;ll actually work with
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-soft">
              No account manager shuffle. The specialists below are the ones in your kickoff
              call, your Slack channel, and your launch retro.
            </p>
          </FadeInUp>
        </div>
      </section>

      <TeamGrid team={teamData} />

      <ContactCta data={homeData.contactCta} />
    </>
  );
}
