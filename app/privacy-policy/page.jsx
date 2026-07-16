import FadeInUp from "@/components/motion/FadeInUp";
import Badge from "@/components/ui/Badge";
import siteData from "@/data/site.json";
import contactData from "@/data/contact.json";

export const metadata = {
  title: "Privacy Policy",
  description: "How Nimbus Digital collects, uses, and protects your information.",
};

const SECTIONS = [
  {
    title: "1. Information we collect",
    body: "We collect information you provide directly, such as your name, email address, and project details when you fill out a contact form or subscribe to our newsletter. We also collect standard analytics data, including pages visited and general location, through cookies and similar technologies.",
  },
  {
    title: "2. How we use your information",
    body: "We use the information we collect to respond to inquiries, deliver the services you've requested, send occasional newsletter updates you've opted into, and understand how visitors use our site so we can improve it.",
  },
  {
    title: "3. Cookies",
    body: "Our site uses cookies for basic analytics and to remember your preferences. You can disable cookies through your browser settings, though some site functionality may be affected.",
  },
  {
    title: "4. How we share information",
    body: "We do not sell your personal information. We may share information with service providers who help us operate our business, such as email delivery and analytics providers, under agreements that limit their use of your data.",
  },
  {
    title: "5. Data retention",
    body: "We retain contact and project information for as long as needed to fulfill the purpose it was collected for, or as required by law, after which it is securely deleted.",
  },
  {
    title: "6. Your rights",
    body: "You may request access to, correction of, or deletion of your personal information at any time by contacting us using the details below. We'll respond within a reasonable timeframe.",
  },
  {
    title: "7. Changes to this policy",
    body: "We may update this policy occasionally to reflect changes in our practices. The date below reflects the most recent revision.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="pb-20 pt-40 sm:pt-48">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="flex flex-col items-start gap-4">
          <Badge>Legal</Badge>
          <h1 className="text-3xl font-bold text-slate sm:text-4xl">Privacy Policy</h1>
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
            <h2 className="text-lg font-semibold text-slate">8. Contact us</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-soft sm:text-base">
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${contactData.email}`} className="focus-ring font-medium text-sky hover:underline">
                {contactData.email}
              </a>{" "}
              or mailed to {siteData.name}, {contactData.office.addressLines.join(", ")}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
