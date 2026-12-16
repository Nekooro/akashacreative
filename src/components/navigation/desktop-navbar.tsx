"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { navLinks, services, site } from "@/data/static/site";
import { cn } from "@/lib/utils";

type MenuKey = "/what-we-do" | "/works";

const IOS_EASE = [0.22, 1, 0.36, 1] as const;

const MENU_CONTENT: Record<
  MenuKey,
  {
    primaryTitle: string;
    primary: { label: string; href: string }[];
    secondaryTitle: string;
    secondary: { label: string; href: string }[];
    tertiaryTitle: string;
    tertiary: { label: string; href: string; external?: boolean }[];
  }
> = {
  "/what-we-do": {
    primaryTitle: "Explore Pillars",
    primary: [
      { label: "All Capabilities", href: "/what-we-do" },
      ...services.map((s) => ({
        label: s.title,
        href: `/what-we-do#${s.slug}`,
      })),
    ],
    secondaryTitle: "Core Focus",
    secondary: [
      { label: "Enterprise Portals & Web Apps", href: "/what-we-do#fullstack-architect" },
      { label: "Self-Hosted ERP & Docker", href: "/what-we-do#fullstack-architect" },
      { label: "Corporate & Event Coverage", href: "/what-we-do#photography" },
      { label: "Company Profiles & Aftermovies", href: "/what-we-do#videography" },
      { label: "Multi-Cam Hybrid Broadcast", href: "/what-we-do#live-streaming" },
    ],
    tertiaryTitle: "More from Akasha",
    tertiary: [
      { label: "Selected Works", href: "/works" },
      { label: "Operating Principles", href: "/about" },
      { label: "Start a Project", href: "/contact" },
      {
        label: `Ask ${site.butler.name} on WhatsApp`,
        href: `https://wa.me/${site.butler.whatsapp}`,
        external: true,
      },
    ],
  },
  "/works": {
    primaryTitle: "Featured Case Studies",
    primary: [
      { label: "Explore All Works", href: "/works" },
      { label: "Arasa Self-Hosted ERP", href: "/works/arasa-self-hosted-erp" },
      { label: "Arasa Operations Suite", href: "/works/arasa-operations-automation" },
      { label: "Tapakswaka Space ERP", href: "/works/tapakswaka-space-erp" },
      { label: "LAZISNU Digital Portal", href: "/works/lazisnu-sumokembangsri-portal" },
    ],
    secondaryTitle: "By Discipline",
    secondary: [
      { label: "Fullstack Architect", href: "/works" },
      { label: "Photography", href: "/works" },
      { label: "Videography", href: "/works" },
      { label: "Live Streaming", href: "/works" },
    ],
    tertiaryTitle: "Studio & R&D",
    tertiary: [
      { label: "Rexxy AI Butler", href: "/works/rexxy-ai-professional-butler" },
      { label: "ByDrive 5-in-1 Storage", href: "/works/bydrive-unified-cloud-storage" },
      { label: "Corporate Event Archive", href: "/works/enterprise-corporate-event-documentation" },
      { label: "Hybrid Conference Broadcast", href: "/works/multi-cam-hybrid-conference-broadcast" },
    ],
  },
};

function hasMenu(href: string): href is MenuKey {
  return href === "/what-we-do" || href === "/works";
}

export function DesktopNavbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [openMenu, setOpenMenu] = React.useState<MenuKey | null>(null);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    clearTimer();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 90);
  };

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimer();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeContent = openMenu ? MENU_CONTENT[openMenu] : null;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 hidden md:block"
      onMouseLeave={scheduleClose}
      onMouseEnter={clearTimer}
    >
      {/* Frosted single-row top bar */}
      <div className="relative z-20 border-b border-[#1a1a1a]/10 bg-[#faf7f5]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-11 w-full max-w-5xl items-center justify-between px-6">
          <Link
            href="/"
            aria-label={`${site.name} Home`}
            onMouseEnter={() => setOpenMenu(null)}
            className="flex items-center gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
          >
            <BrandLogo tone="hitam" className="h-5 w-5 shrink-0" />
            <span className="flex items-baseline gap-1 leading-none text-[#1a1a1a]">
              <span className="font-sans text-sm font-bold tracking-tight">
                Akasha
              </span>
              <span className="font-serif text-xs italic text-[#9b2c2c]">
                Creative.
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
              const expandable = hasMenu(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  aria-expanded={expandable ? openMenu === link.href : undefined}
                  onMouseEnter={() => {
                    clearTimer();
                    setOpenMenu(expandable ? link.href : null);
                  }}
                  onFocus={() => {
                    if (expandable) setOpenMenu(link.href);
                    else setOpenMenu(null);
                  }}
                  onClick={() => setOpenMenu(null)}
                  className={cn(
                    "py-2 text-xs font-medium tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]",
                    isActive || openMenu === link.href
                      ? "text-[#9b2c2c]"
                      : "text-[#1a1a1a]/80 hover:text-[#1a1a1a]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-full bg-[#9b2c2c] px-3.5 py-1 text-xs font-medium text-white transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
          >
            Start project
          </Link>
        </div>
      </div>

      {/* Blurred backdrop scrim */}
      <AnimatePresence>
        {activeContent ? (
          <motion.div
            key="scrim"
            aria-hidden="true"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: IOS_EASE }}
            onClick={() => setOpenMenu(null)}
            className="fixed inset-0 top-11 z-10 bg-[#1a1a1a]/20 backdrop-blur-md"
          />
        ) : null}
      </AnimatePresence>

      {/* Full-width Apple-style mega dropdown curtain */}
      <AnimatePresence>
        {activeContent ? (
          <motion.div
            key={openMenu}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.24, ease: IOS_EASE }}
            className="relative z-20 border-b border-[#1a1a1a]/10 bg-[#faf7f5]/95 shadow-xl backdrop-blur-2xl"
          >
            <div className="mx-auto grid w-full max-w-5xl grid-cols-[1.35fr_1fr_1fr] gap-10 px-6 py-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#57534e]">
                  {activeContent.primaryTitle}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {activeContent.primary.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="inline-block py-0.5 font-sans text-xl font-semibold tracking-tight text-[#1a1a1a] transition-colors hover:text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#57534e]">
                  {activeContent.secondaryTitle}
                </p>
                <ul className="mt-3 space-y-2">
                  {activeContent.secondary.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="text-xs font-medium text-[#1a1a1a]/85 transition-colors hover:text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#57534e]">
                  {activeContent.tertiaryTitle}
                </p>
                <ul className="mt-3 space-y-2">
                  {activeContent.tertiary.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className="text-xs font-medium text-[#1a1a1a]/85 transition-colors hover:text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="text-xs font-medium text-[#1a1a1a]/85 transition-colors hover:text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
