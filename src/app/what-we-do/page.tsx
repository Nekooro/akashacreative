import type { Metadata } from "next";
import Link from "next/link";
import { services, site } from "@/data/static/site";
import { Sheet } from "@/components/ui/sheet";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Fullstack architecture, photography, videography, and live streaming: focus areas, stack, deliverables, and workflow for each of Akasha Creative's four service pillars.",
  alternates: { canonical: "/what-we-do" },
};

export default function WhatWeDoPage() {
  const serviceSchema = services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@id": `${site.url}/#organization` },
  }));

  return (
    <main id="main" className="w-full">
      <JsonLd data={serviceSchema} />

      <Sheet tone="paper">
        <div className="mx-auto w-full max-w-5xl">
          <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">What we do</p>
          <h1 className="mt-4 text-4xl leading-[0.98] sm:text-6xl lg:text-7xl">
            Four pillars, delivered end to end.
          </h1>
          <p className="hand mt-4 text-2xl sm:text-3xl">
            each one stands alone, and they combine when you need both
          </p>
        </div>
      </Sheet>

      {services.map((service, i) => (
        <Sheet key={service.slug} tone={i % 2 === 0 ? "night" : "paper"} morph id={service.slug} className="scroll-mt-24">
          <div className="mx-auto w-full max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <p className={`font-mono text-sm ${i % 2 === 0 ? "text-[#57534e]" : "text-[#9b2c2c]"}`}>
                  Pillar {service.index}
                </p>
                <h2 className="mt-3 text-3xl leading-[0.98] sm:text-5xl lg:text-6xl">
                  {service.title}
                </h2>
                <p className={`hand mt-3 text-2xl sm:text-3xl ${i % 2 === 0 ? "text-[#57534e]" : ""}`}>
                  {service.tagline}
                </p>
              </div>
              <div>
                <p className="leading-relaxed" style={{ color: "var(--sheet-muted)" }}>
                  {service.description}
                </p>
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--sheet-muted)" }}>
                      Focus areas
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm">
                      {service.focusAreas.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {service.stack.length > 0 ? (
                      <>
                        <h3 className="mt-8 font-mono text-xs uppercase tracking-widest" style={{ color: "var(--sheet-muted)" }}>
                          Core stack
                        </h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {service.stack.map((tech) => (
                            <li key={tech} className="rounded-full border border-current/30 px-3 py-1 font-mono text-xs">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--sheet-muted)" }}>
                      Workflow
                    </h3>
                    <ol className="mt-3 space-y-2 text-sm">
                      {service.workflow.map((step, n) => (
                        <li key={step} className="flex gap-3">
                          <span className="font-mono text-xs opacity-60" aria-hidden="true">
                            {String(n + 1).padStart(2, "0")}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Sheet>
      ))}

      <Sheet tone="night">
        <div className="mx-auto w-full max-w-3xl text-center">
          <h2 className="text-3xl leading-[0.98] sm:text-5xl">
            Not sure which pillar fits?
          </h2>
          <p className="mt-4 text-lg" style={{ color: "var(--sheet-muted)" }}>
            Tell us the outcome you need. We will tell you honestly whether
            it is an engineering problem, a production problem, or both.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-[#9b2c2c] px-6 text-sm font-medium text-white transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
          >
            Talk to us
          </Link>
        </div>
      </Sheet>
    </main>
  );
}
