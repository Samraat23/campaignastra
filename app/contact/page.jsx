import FadeInUp from "@/components/motion/FadeInUp";
import Badge from "@/components/ui/Badge";
import ContactForm from "@/components/sections/ContactForm";
import Faq from "@/components/sections/Faq";
import {
  IconClock,
  IconDribbble,
  IconInstagram,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
  IconTwitter,
} from "@/components/ui/Icons";

import contactData from "@/data/contact.json";
import faqData from "@/data/faq.json";

export const metadata = {
  title: "Contact Us",
  description:
    "Tell Nimbus Digital about your project. We reply to every inquiry within one business day.",
};

const SOCIAL_ICONS = {
  twitter: IconTwitter,
  linkedin: IconLinkedin,
  instagram: IconInstagram,
  dribbble: IconDribbble,
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-40 sm:pt-48">
        <div className="mesh-gradient pointer-events-none absolute inset-0 -z-10 opacity-50" />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col items-center gap-6">
            <Badge>Contact Us</Badge>
            <h1 className="text-4xl font-bold leading-tight text-slate sm:text-5xl">
              Let&apos;s talk about your project
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-slate-soft">
              {contactData.responseTime} Tell us a bit about what you&apos;re working on and
              we&apos;ll take it from there.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:px-8">
          <FadeInUp className="glass-panel rounded-[2rem] p-6 shadow-soft sm:p-10">
            <ContactForm />
          </FadeInUp>

          <FadeInUp delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_-18px_rgba(30,36,51,0.15)]">
              <h2 className="text-lg font-semibold text-slate">{contactData.office.name}</h2>
              <div className="mt-4 flex flex-col gap-4 text-sm text-slate-soft">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-sky">
                    <IconMapPin width={16} height={16} />
                  </span>
                  <span>
                    {contactData.office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-sky">
                    <IconPhone width={16} height={16} />
                  </span>
                  <a href={`tel:${contactData.phone.replace(/[^\d+]/g, "")}`} className="focus-ring hover:text-sky">
                    {contactData.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-sky">
                    <IconMail width={16} height={16} />
                  </span>
                  <a href={`mailto:${contactData.email}`} className="focus-ring hover:text-sky">
                    {contactData.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-7 shadow-[0_10px_30px_-18px_rgba(30,36,51,0.15)]">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-slate">
                <IconClock width={18} height={18} className="text-sky" />
                Business hours
              </h2>
              <div className="mt-4 flex flex-col gap-2 text-sm">
                {contactData.businessHours.map((slot) => (
                  <div key={slot.days} className="flex justify-between text-slate-soft">
                    <span>{slot.days}</span>
                    <span className="font-medium text-slate">{slot.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center rounded-3xl border border-dashed border-slate/15 bg-mist/50 p-10 text-center">
              <div>
                <IconMapPin width={26} height={26} className="mx-auto text-sky" />
                <p className="mt-3 text-sm font-medium text-slate">Map preview</p>
                <p className="mt-1 text-xs text-slate-soft">
                  Interactive map embed goes here on deployment.
                </p>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              {Object.entries(contactData.social).map(([key, href]) => {
                const Icon = SOCIAL_ICONS[key];
                if (!Icon) return null;
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-mist text-slate-soft transition-colors hover:bg-sky hover:text-white"
                  >
                    <Icon width={16} height={16} />
                  </a>
                );
              })}
            </div>
          </FadeInUp>
        </div>
      </section>

      <Faq eyebrow="Before you reach out" headline="A few quick answers" items={faqData} />
    </>
  );
}
