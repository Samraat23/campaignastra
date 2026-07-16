"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import navData from "@/data/nav.json";
import siteData from "@/data/site.json";
import Button from "@/components/ui/Button";
import { IconChevronDown, IconClose, IconMenu, SERVICE_ICON_MAP } from "@/components/ui/Icons";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation. Setting state during render (rather than in
  // an effect) is the React-recommended way to reset state when a prop
  // changes, and avoids an extra cascading render pass.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div
          className={`glass-panel flex w-full items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-shadow duration-300 sm:px-5 ${
            scrolled ? "shadow-glass" : "shadow-none border-transparent bg-white/40"
          }`}
        >
          <Link href="/" className="focus-ring flex items-center gap-2 rounded-full px-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] text-sm font-bold text-white">
              N
            </span>
            <span className="font-display text-lg font-bold text-slate">{siteData.logoText}</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navData.primary.map((link) => {
              if (link.megaMenu) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      type="button"
                      className={`focus-ring flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                        isActive(link.href) ? "text-sky" : "text-slate hover:text-sky"
                      }`}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      onClick={() => setMegaOpen((v) => !v)}
                    >
                      {link.label}
                      <IconChevronDown
                        width={14}
                        height={14}
                        className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="glass-panel absolute left-1/2 top-full mt-3 w-[640px] -translate-x-1/2 rounded-3xl p-5 shadow-glass"
                        >
                          <div className="grid grid-cols-2 gap-2">
                            {navData.servicesMenu.map((service) => {
                              const Icon = SERVICE_ICON_MAP[service.icon];
                              return (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  className="focus-ring group flex items-start gap-3 rounded-2xl p-3 transition-colors duration-200 hover:bg-white"
                                >
                                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mist text-sky transition-colors duration-200 group-hover:bg-[linear-gradient(135deg,var(--color-sky),var(--color-lavender))] group-hover:text-white">
                                    {Icon && <Icon width={18} height={18} />}
                                  </span>
                                  <span>
                                    <span className="block text-sm font-semibold text-slate">{service.title}</span>
                                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-soft">
                                      {service.description}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mt-2 flex justify-end border-t border-slate/8 pt-3">
                            <Link href="/services" className="focus-ring rounded-full px-3 py-1.5 text-sm font-semibold text-sky hover:underline">
                              View all services
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`focus-ring rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive(link.href) ? "text-sky" : "text-slate hover:text-sky"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href={navData.cta.href} size="sm">
              {navData.cta.label}
            </Button>
          </div>

          <button
            type="button"
            className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-slate lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-2 overflow-hidden sm:mx-6 lg:hidden"
          >
            <div className="glass-panel flex flex-col gap-1 rounded-3xl p-4 shadow-glass">
              {navData.primary.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`focus-ring rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                    isActive(link.href) ? "bg-mist text-sky" : "text-slate hover:bg-mist"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-wrap gap-2 px-2">
                {navData.servicesMenu.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="focus-ring rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-slate-soft hover:text-sky"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
              <div className="mt-3 px-2">
                <Button href={navData.cta.href} size="sm" className="w-full">
                  {navData.cta.label}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
