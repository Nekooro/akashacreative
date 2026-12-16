import type { Metadata } from "next";
import { site } from "@/data/static/site";
import { Sheet } from "@/components/ui/sheet";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Akasha Creative via WhatsApp: founder direct or the Rexxy AI butler.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main" className="w-full">
      <Sheet tone="night">
        <div className="mx-auto w-full max-w-4xl">
          <p className="font-mono text-sm text-[#57534e]">Contact</p>
          <h1 className="mt-4 text-4xl leading-[0.98] sm:text-6xl lg:text-7xl">
            Let&apos;s talk about the work.
          </h1>
          <p className="hand mt-4 text-2xl text-[#57534e] sm:text-3xl">
            we answer within one business day
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#57534e]">
            Reach us directly on WhatsApp. For project inquiries, scheduling,
            and operational triage, the Rexxy butler responds around the
            clock, or message the founder directly.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`https://wa.me/${site.founder.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#9b2c2c] px-6 py-3 text-center text-sm font-medium text-white transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c] sm:w-auto"
            >
              {site.founder.name}, {site.founder.role}
            </a>
            <a
              href={`https://wa.me/${site.butler.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#9b2c2c]/40 px-6 py-3 text-center text-sm font-medium text-[#9b2c2c] transition-colors hover:bg-[#9b2c2c]/10 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c] sm:w-auto"
            >
              {site.butler.name}, {site.butler.role}
            </a>
          </div>
        </div>
      </Sheet>
    </main>
  );
}
