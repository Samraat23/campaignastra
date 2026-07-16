import FadeInUp from "@/components/motion/FadeInUp";
import Badge from "@/components/ui/Badge";
import siteData from "@/data/site.json";
import contactData from "@/data/contact.json";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms that govern use of the Nimbus Digital website and services.",
};

const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    body: `By accessing ${siteData.name}'s website, you agree to be bound by these terms and conditions. If you do not agree, please discontinue use of the site.`,
  },
  {
    title: "2. Use of the website",
    body: "Content on this site is provided for general informational purposes. You agree not to misuse the site, attempt to gain unauthorized access to our systems, or use the site in any way that could damage or impair it.",
  },
  {
    title: "3. Intellectual property",
    body: "All content on this site, including text, graphics, and design elements, is the property of Nimbus Digital unless otherwise noted, and may not be reproduced without permission.",
  },
  {
    title: "4. Service engagements",
    body: "Any project work is governed by a separate signed statement of work or service agreement, which takes precedence over these general terms in the event of conflict.",
  },
  {
    title: "5. Limitation of liability",
    body: "Nimbus Digital is not liable for any indirect, incidental, or consequential damages arising from use of this website, to the fullest extent permitted by law.",
  },
  {
    title: "6. Third-party links",
    body: "Our site may contain links to third-party websites. We are not responsible for the content or practices of any linked sites.",
  },
  {
    title: "7. Governing law",
    body: "These terms are governed by the laws of the State of Texas, without regard to conflict of law principles.",
  },
  {
    title: "8. Changes to these terms",
    body: "We may revise these terms from time to time. Continued use of the site after changes are posted constitutes acceptance of the revised terms.",
  },
];

export default function TermsPage() {
  return (
    <section className="pb-20 pt-40 sm:pt-48">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="flex flex-col items-start gap-4">
          <Badge>Legal</Badge>
          <h1 className="text-3xl font-bold text-slate sm:text-4xl">Terms &amp; Conditions</h1>
          <p className="text-sm text-slate-soft">Last updated: July 1, 2026</p>
        </FadeInUp>

        <div className="mt-10 flex flex-col gap-8">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-semibold text-slate">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-soft sm:text-base">
                {section.body}
              </p>
            </div>
          ))}

          <div>
            <h2 className="text-lg font-semibold text-slate">9. Contact us</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-soft sm:text-base">
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${contactData.email}`} className="focus-ring font-medium text-sky hover:underline">
                {contactData.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
