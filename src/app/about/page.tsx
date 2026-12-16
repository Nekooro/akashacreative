import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { principles, site } from "@/data/static/site";
import { siteConfigRepository } from "@/lib/repositories/site-config.repo";
import { resolveStorageUrl } from "@/lib/media";
import { Sheet } from "@/components/ui/sheet";
import { Reveal } from "@/components/ui/reveal";
import { PenArrowNote, PenSwoosh } from "@/components/ui/pen-mark";
import { JourneyTimeline } from "@/components/about/journey-timeline";
import { ToolsMarquee } from "@/components/about/tools-marquee";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Us",
  description:
    "How Akasha Creative grew from graphic design in 2016 and event photography in 2018 into fullstack and self-hosted IT architecture in 2025.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { founder } = await siteConfigRepository.get();
  const founderInitials = founder.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <main id="main" className="w-full">
      {/* Band 1: Manifesto + Studio ID */}
      <Sheet tone="paper">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">
              About us
            </p>
            <span className="hand text-2xl text-[#9b2c2c]">
              design to camera to code
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            From banners in 2016 to{" "}
            <PenSwoosh className="italic">self-hosted</PenSwoosh> systems in 2025.
          </h1>

          <div className="mt-10 grid items-start gap-8 lg:mt-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <Reveal>
              <div className="space-y-5 text-base leading-relaxed text-[#57534e] sm:text-lg">
                <p>
                  {site.name}, founded by{" "}
                  <span className="pen-underline font-medium text-[#1a1a1a]">
                    {founder.name}
                  </span>
                  , was never planned as a traditional agency. It grew out of a
                  restless curiosity for technology and a refusal to fall behind.
                </p>
                <p>
                  Every chapter stacked on top of the last: Illustrator and
                  Lightroom taught visual clarity, live event production taught
                  reliability under pressure, and fullstack architecture tied
                  both into systems clients own completely.
                </p>
                <p>
                  No account managers playing telephone. Whoever designs the
                  architecture or frames the shot is the person talking to you.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/works"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#9b2c2c] px-6 text-sm font-medium text-white transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  See what we shipped
                </Link>
                <a
                  href={`https://wa.me/${founder.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1a1a1a]/20 px-6 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a]/5 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  Chat with {founder.name.split(" ")[0]}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <aside className="bento-card p-6 sm:p-8">
                <div className="flex items-center gap-4 border-b border-[#1a1a1a]/10 pb-5">
                  {founder.photoPath ? (
                    <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-[#faf7f5]">
                      <Image
                        src={resolveStorageUrl(founder.photoPath)}
                        alt={founder.name}
                        fill
                        sizes="80px"
                        className="object-cover object-top mix-blend-multiply"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex aspect-[4/5] w-20 shrink-0 items-center justify-center rounded-xl bg-[#9b2c2c] font-display text-xl font-bold text-white"
                    >
                      {founderInitials}
                    </div>
                  )}
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#9b2c2c]">
                      Studio ID
                    </p>
                    <h2 className="mt-1 font-sans text-lg font-bold tracking-tight text-[#1a1a1a]">
                      {founder.name}
                    </h2>
                    <p className="font-mono text-xs text-[#57534e]">
                      {founder.role}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-xs text-[#57534e]">Base</dt>
                    <dd className="text-right font-medium text-[#1a1a1a]">
                      Indonesia, working worldwide
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-xs text-[#57534e]">2016</dt>
                    <dd className="text-right font-medium text-[#1a1a1a]">
                      Graphic Design &amp; Manipulation
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-xs text-[#57534e]">2018</dt>
                    <dd className="text-right font-medium text-[#1a1a1a]">
                      Photography · 1,000+ events
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-xs text-[#57534e]">2025</dt>
                    <dd className="text-right font-medium text-[#1a1a1a]">
                      IT Architect · Dasamuka AI
                    </dd>
                  </div>
                </dl>
              </aside>
            </Reveal>
          </div>

          <ToolsMarquee />
        </div>
      </Sheet>

      {/* Band 2: Horizontal Alternating Timeline + Behind the Story */}
      <Sheet tone="night" morph>
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">
                  The timeline
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                  How one skill pulled in the next.
                </h2>
              </div>
              <PenArrowNote label="click a year for the story" direction="left" />
            </div>
          </Reveal>

          <div className="mt-10">
            <JourneyTimeline />
          </div>
        </div>
      </Sheet>

      {/* Band 3: How We Actually Work (Varied Bento) */}
      <Sheet tone="paper">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">
              How we work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Six rules we actually stick to.
            </h2>
            <p className="hand mt-2 text-2xl text-[#9b2c2c] sm:text-3xl">
              no corporate fluff, just how projects run here
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, idx) => {
              const isHighlight = idx === 0;
              return (
                <Reveal
                  key={principle.title}
                  delay={idx * 0.05}
                  className={isHighlight ? "md:col-span-2 lg:col-span-2" : ""}
                >
                  <div
                    className={
                      isHighlight
                        ? "flex h-full flex-col justify-between rounded-[20px] bg-[#9b2c2c] p-6 text-white shadow-lg md:rounded-[32px] sm:p-8"
                        : "bento-card flex h-full flex-col justify-between p-6 sm:p-8"
                    }
                  >
                    <div className="flex items-center justify-between gap-4 font-mono text-xs">
                      <span
                        className={
                          isHighlight ? "text-white/80" : "text-[#57534e]"
                        }
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={
                          isHighlight ? "text-white/90" : "text-[#9b2c2c]"
                        }
                      >
                        {principle.label}
                      </span>
                    </div>
                    <div className="mt-6">
                      <h3
                        className={`font-sans text-xl font-bold tracking-tight sm:text-2xl ${
                          isHighlight ? "text-white" : "text-[#1a1a1a]"
                        }`}
                      >
                        {principle.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isHighlight ? "text-white/90" : "text-[#57534e]"
                        }`}
                      >
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Sheet>

      {/* Band 4: Casual Direct Close */}
      <Sheet tone="night">
        <div className="mx-auto w-full max-w-4xl">
          <Reveal>
            <div className="bento-card p-6 text-center sm:p-12">
              <p className="hand text-2xl text-[#9b2c2c] sm:text-3xl">
                still reading? let&apos;s talk
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
                Got a messy brief? Even better.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#57534e] sm:text-base">
                Tell us what you are trying to ship or document. We will give
                you a straight answer on scope, timeline, and cost.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${founder.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#9b2c2c] px-6 text-sm font-medium text-white transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  Message {founder.name.split(" ")[0]} on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1a1a1a]/20 px-6 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a]/5 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  Other contact options
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Sheet>
    </main>
  );
}
