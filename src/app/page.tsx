import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/data/static/site";
import { categoryLabel } from "@/lib/repositories/types";
import { worksRepository } from "@/lib/repositories/works.repo";
import { siteConfigRepository } from "@/lib/repositories/site-config.repo";
import { testimonialsRepository } from "@/lib/repositories/testimonials.repo";
import { coverOf, resolveMediaUrl, resolveStorageUrl } from "@/lib/media";
import { WorkCard } from "@/components/works/work-card";
import { Sheet } from "@/components/ui/sheet";
import { CountUpMetric } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { PenArrowNote, PenOval, PenSwoosh } from "@/components/ui/pen-mark";
import WaveMesh from "@/components/ui/wave-mesh";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [featured, allWorks, config, testimonials] = await Promise.all([
    worksRepository.listFeatured(),
    worksRepository.list(),
    siteConfigRepository.get(),
    testimonialsRepository.listPublished(),
  ]);
  const [heroWork, ...secondaryFeatured] = featured;
  const heroCover = heroWork ? coverOf(heroWork) : null;
  const { founder, butler, metrics, availability } = config;
  const founderInitials = founder.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <main id="main" className="w-full">
      {/* Band 1: Hook Hero + Immediate Visual Proof */}
      <section className="relative">
        <WaveMesh
          colors={["#faf7f5", "#b9a89a", "#9b2c2c"]}
          crests
          className="w-full lg:min-h-[100svh]"
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-12 pb-16 sm:px-6 md:pt-24 lg:min-h-[100svh] lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-24">
            <div className="flex flex-col gap-5 sm:gap-6">
              <p className="flex items-center gap-2 font-mono text-sm text-[#57534e]">
                {availability.acceptingProjects ? (
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9b2c2c] opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2 rounded-full bg-[#9b2c2c]" />
                  </span>
                ) : null}
                {availability.label}
              </p>
              <h1 className="text-4xl font-bold leading-[1.03] tracking-tight text-[#1a1a1a] sm:text-6xl lg:text-[4.25rem]">
                One team for the software you{" "}
                <PenSwoosh delay={0.2} className="italic">
                  own
                </PenSwoosh>{" "}
                and the story you show.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#57534e] sm:text-lg">
                Most businesses split engineering and media across separate
                vendors. Since 2018 we have delivered over a thousand visual
                productions; since 2025 we ship self-hosted ERP and enterprise
                platforms under one roof.
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#9b2c2c] px-6 text-sm font-medium text-white transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  Start a project
                </Link>
                <Link
                  href="/works"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1a1a1a]/20 bg-[#faf7f5]/80 px-6 text-sm font-medium text-[#1a1a1a] backdrop-blur-sm transition-colors hover:bg-[#1a1a1a]/5 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  Browse {allWorks.length} shipped works
                </Link>
              </div>
            </div>

            {heroWork ? (
              <div className="relative">
                <div className="mb-2 flex justify-end lg:pr-4">
                  <PenArrowNote label="flagship case" direction="down" />
                </div>
                <Link
                  href={`/works/${heroWork.slug}`}
                  className="bento-card bento-card-link group flex flex-col overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f0ebe8]">
                  {heroCover ? (
                    <Image
                      src={resolveMediaUrl(heroCover)}
                      alt={heroCover.altText}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : null}
                </div>
                <div className="flex flex-col gap-2 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 font-mono text-xs">
                    <span className="text-[#9b2c2c]">
                      {categoryLabel(heroWork.category)}
                    </span>
                    <span className="text-[#57534e]">
                      {heroWork.clientName ?? "Featured"}
                      {heroWork.projectYear ? ` · ${heroWork.projectYear}` : ""}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight text-[#1a1a1a]">
                    {heroWork.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#57534e] line-clamp-2">
                    {heroWork.summary}
                  </p>
                  <p className="mt-1 font-mono text-xs font-medium text-[#9b2c2c]">
                    Read case study{" "}
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                    >
                      ›
                    </span>
                  </p>
                </div>
              </Link>
              </div>
            ) : null}
          </div>
        </WaveMesh>
      </section>

      {/* Band 2: Selected Work First (Proof Before the Pitch) */}
      <Sheet tone="paper">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">
                  Selected work
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                  Proof <PenSwoosh>before</PenSwoosh> the pitch.
                </h2>
                <p className="hand mt-2 text-2xl text-[#9b2c2c] sm:text-3xl">
                  platforms we shipped, productions we delivered
                </p>
              </div>
              <Link
                href="/works"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
              >
                All {allWorks.length} works <span aria-hidden="true">›</span>
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondaryFeatured.map((work, idx) => (
              <Reveal key={work.id} delay={idx * 0.08}>
                <WorkCard work={work} />
              </Reveal>
            ))}
          </div>
        </div>
      </Sheet>

      {/* Band 3: Why One Team + Animated Track Record */}
      <Sheet tone="night" morph>
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">
              Why one studio
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Most studios pick a side. We kept both.
            </h2>
            <div className="mt-8 grid gap-6 border-t border-[#1a1a1a]/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#57534e]">
                  The usual split
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
                  An agency delivers photos and video without understanding your
                  platform. A dev shop ships the backend and treats presentation
                  as an afterthought.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#9b2c2c]">
                  How we work
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#1a1a1a]">
                  One senior team handles the architecture, self-hosted
                  deployment, and visual production together, with clean
                  documentation and zero lock-in.
                </p>
              </div>
            </div>
            <Link
              href="/about"
              className="mt-8 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
            >
              Read our operating principles <span aria-hidden="true">›</span>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-3 flex justify-end">
              <PenArrowNote label="real numbers, zero fluff" direction="down" />
            </div>
            <dl className="grid grid-cols-2 gap-4 sm:gap-6">
              {metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className="bento-card flex flex-col justify-between p-6 sm:p-8"
                >
                  <dd className="text-4xl font-bold tracking-tight text-[#1a1a1a] sm:text-5xl">
                    {idx === 1 ? (
                      <PenOval>
                        <CountUpMetric value={m.value} />
                      </PenOval>
                    ) : (
                      <CountUpMetric value={m.value} />
                    )}
                  </dd>
                  <dt className="mt-3 text-sm leading-snug text-[#57534e]">
                    {m.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Sheet>

      {/* Band 4: Four Pillars as Editorial Numbered Index */}
      <Sheet tone="paper">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">
                  Capabilities
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                  Four pillars. Each ships on its own.
                </h2>
                <p className="hand mt-2 text-2xl text-[#9b2c2c] sm:text-3xl">
                  pick one, or combine all four
                </p>
              </div>
              <Link
                href="/what-we-do"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
              >
                Full scope & workflow <span aria-hidden="true">›</span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 divide-y divide-[#1a1a1a]/12 border-y border-[#1a1a1a]/12">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.06}>
                <Link
                  href={`/what-we-do#${service.slug}`}
                  className="group grid items-center gap-4 py-6 transition-colors hover:bg-[#1a1a1a]/[0.02] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c] md:grid-cols-[72px_1.1fr_1.4fr_auto] md:gap-8 md:px-4"
                >
                  <span className="font-mono text-sm text-[#57534e]">
                    {service.index}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#1a1a1a] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#57534e]">
                      {service.tagline}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#57534e]">
                    {service.focusAreas.slice(0, 2).join(" · ")}
                  </p>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#9b2c2c]">
                    Details{" "}
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    >
                      ›
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Sheet>

      {/* Band 5: Founder's Note + Conditional Client Testimonials */}
      <Sheet tone="night" morph>
        <div className="mx-auto w-full max-w-6xl space-y-12">
          <Reveal>
            <div className="bento-card relative overflow-hidden p-6 sm:p-10 lg:p-12">
              {/* Subtle editorial quote watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-4 select-none font-serif text-[14rem] leading-none text-[#1a1a1a]/[0.04] sm:left-8 sm:text-[18rem]"
              >
                &ldquo;
              </span>

              <div className="relative grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr] lg:gap-12">
                {/* Portrait on top for mobile, right side for tablet/desktop */}
                <div className="order-1 flex flex-col items-center gap-3 md:order-2 md:items-end">
                  <div className="hidden md:flex md:w-full md:max-w-[320px] md:justify-between">
                    <PenArrowNote label="systems architect" direction="down" className="text-xl" />
                    <PenArrowNote label="visual director" direction="down" className="text-xl" />
                  </div>
                  {founder.photoPath ? (
                    <div className="relative aspect-[4/5] w-56 overflow-hidden rounded-2xl bg-[#faf7f5] sm:w-64 lg:w-full lg:max-w-[320px]">
                      <Image
                        src={resolveStorageUrl(founder.photoPath)}
                        alt={founder.name}
                        fill
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 224px"
                        className="object-cover object-top mix-blend-multiply"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex aspect-[4/5] w-56 items-center justify-center rounded-2xl bg-[#9b2c2c] font-display text-4xl font-bold text-white sm:w-64 lg:w-full lg:max-w-[320px]"
                    >
                      {founderInitials}
                    </div>
                  )}
                  <p className="hand text-lg text-[#9b2c2c] md:hidden">
                    systems architect · visual director
                  </p>
                </div>

                {/* Editorial typography & quote */}
                <div className="order-2 flex flex-col justify-between gap-6 md:order-1">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#9b2c2c]">
                    <span aria-hidden="true" className="font-serif text-lg leading-none">
                      &ldquo;
                    </span>
                    <span>Founder&apos;s note</span>
                  </div>

                  <div>
                    <h2 className="font-sans text-3xl font-bold uppercase leading-[0.98] tracking-tight text-[#1a1a1a] sm:text-4xl lg:text-5xl">
                      {founder.name.split(" ").slice(0, 2).join(" ")}
                      <span className="block">
                        {founder.name.split(" ").slice(2).join(" ")}
                      </span>
                    </h2>
                    <p className="mt-2 font-mono text-sm font-medium text-[#9b2c2c]">
                      {founder.role}
                    </p>
                  </div>

                  <div className="relative border-l-2 border-[#9b2c2c] pl-4 sm:pl-5">
                    <blockquote className="font-serif text-base italic leading-relaxed text-[#1a1a1a] sm:text-lg">
                      &ldquo;{founder.quote}&rdquo;
                    </blockquote>
                    <p className="hand mt-3 text-2xl text-[#9b2c2c]">
                      ~ {founder.name.split(" ")[0]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1a1a1a]/10 pt-5">
                    <span className="font-mono text-xs text-[#57534e]">
                      {site.domain}
                    </span>
                    <div className="flex flex-wrap gap-4 text-sm font-medium">
                      <a
                        href={`https://wa.me/${founder.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                      >
                        Message {founder.name.split(" ")[0]} directly
                      </a>
                      <Link
                        href="/about"
                        className="inline-flex min-h-11 items-center text-[#57534e] transition-colors hover:text-[#1a1a1a] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                      >
                        About the studio <span aria-hidden="true" className="ml-1">›</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {testimonials.length > 0 ? (
            <div>
              <Reveal>
                <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">
                  Client notes
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  What clients say after handover.
                </h2>
              </Reveal>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((t, idx) => (
                  <Reveal key={t.id} delay={idx * 0.08}>
                    <figure className="bento-card flex h-full flex-col justify-between gap-6 p-6">
                      <blockquote className="text-sm leading-relaxed text-[#1a1a1a]">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                      <figcaption className="border-t border-[#1a1a1a]/10 pt-4">
                        <p className="text-sm font-semibold text-[#1a1a1a]">
                          {t.clientName}
                        </p>
                        {(t.clientRole || t.companyName) ? (
                          <p className="mt-0.5 font-mono text-xs text-[#57534e]">
                            {[t.clientRole, t.companyName].filter(Boolean).join(" · ")}
                          </p>
                        ) : null}
                        {t.workSlug ? (
                          <Link
                            href={`/works/${t.workSlug}`}
                            className="mt-2 inline-flex items-center font-mono text-xs font-medium text-[#9b2c2c] outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                          >
                            View project <span aria-hidden="true" className="ml-1">›</span>
                          </Link>
                        ) : null}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Sheet>

      {/* Band 6: Direct Closing CTA */}
      <Sheet tone="paper">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <div className="bento-card border-[#9b2c2c]/15 p-6 sm:p-12">
              <p className="font-mono text-xs uppercase tracking-widest text-[#9b2c2c]">
                Next step
              </p>
              <h2 className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-[#1a1a1a] sm:text-4xl lg:text-5xl">
                Tell us the outcome. We will tell you which pillar it needs.
              </h2>
              <p className="mt-4 max-w-xl text-[#57534e]">
                No pitch decks required. Whether it is an engineering problem, a
                production problem, or both, the first conversation is free.
              </p>
              <p className="hand mt-3 text-2xl text-[#9b2c2c]">
                no pitch decks needed, just tell us what you&apos;re building
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#9b2c2c] px-6 text-sm font-medium text-white transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  Start the conversation
                </Link>
                <a
                  href={`https://wa.me/${butler.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1a1a1a]/20 px-6 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a]/5 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                >
                  Ask {butler.name}, our AI butler
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Sheet>
    </main>
  );
}
