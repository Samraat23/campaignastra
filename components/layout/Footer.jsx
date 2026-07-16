"use client";

import Link from "next/link";
import siteData from "@/data/site.json";
import navData from "@/data/nav.json";
import {
  IconArrowUp,
  IconDribbble,
  IconInstagram,
  IconLinkedin,
  IconTwitter,
} from "@/components/ui/Icons";

const SOCIAL_LINKS = [
  { key: "twitter", label: "Twitter", Icon: IconTwitter },
  { key: "linkedin", label: "LinkedIn", Icon: IconLinkedin },
  { key: "instagram", label: "Instagram", Icon: IconInstagram },
  { key: "dribbble", label: "Dribbble", Icon: IconDribbble },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate/8 bg-white">
      <div className="mesh-gradient pointer-events-none absolute inset-0 opacity-10" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] text-sm font-bold text-white">
                N
              </span>
              <span className="font-display text-lg font-bold text-slate">{siteData.logoText}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-soft">
              {siteData.tagline} We&apos;re a digital marketing and product studio helping growing
              teams build websites, apps, and campaigns that hold up under real traffic.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={siteData.social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-mist text-slate-soft transition-colors duration-200 hover:bg-sky hover:text-white"
                >
                  <Icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {navData.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="focus-ring text-sm text-slate-soft transition-colors hover:text-sky">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate">Services</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {navData.servicesMenu.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="focus-ring text-sm text-slate-soft transition-colors hover:text-sky"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate">Resources</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {navData.footerResources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="focus-ring text-sm text-slate-soft transition-colors hover:text-sky">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-slate">Newsletter</h3>
            <form
              className="mt-4 flex items-center gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                placeholder="you@company.com"
                className="focus-ring w-full min-w-0 rounded-full border border-slate/12 bg-background px-4 py-2.5 text-sm text-slate placeholder:text-slate-soft/70"
              />
              <button
                type="submit"
                className="focus-ring shrink-0 rounded-full bg-slate px-4 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate/8 pt-8 sm:flex-row">
          <p className="text-sm text-slate-soft">
            &copy; {year} {siteData.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="focus-ring text-sm text-slate-soft transition-colors hover:text-sky">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="focus-ring text-sm text-slate-soft transition-colors hover:text-sky">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-mist text-slate-soft transition-colors hover:bg-sky hover:text-white"
            >
              <IconArrowUp width={16} height={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
