import type { Metadata } from "next";
import { Suspense } from "react";
import { Poppins, IBM_Plex_Mono, Libre_Baskerville, Caveat } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { site, navLinks } from "@/data/static/site";
import { BrandLogo } from "@/components/brand/brand-logo";
import { SiteDock } from "@/components/navigation/site-dock";
import { JsonLd, organizationSchema } from "@/components/seo/json-ld";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Software Engineering & Visual Production`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    images: [site.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${libreBaskerville.variable} ${ibmPlexMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={organizationSchema()} />
        {children}
        <Suspense fallback={null}>
          <SiteDock />
        </Suspense>
        <footer className="border-t border-[#faf7f5]/10 bg-[#9b2c2c] text-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 pt-12 pb-24 sm:px-6 md:pb-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <BrandLogo className="h-8 w-8 shrink-0" />
              <div>
                <p className="text-base font-semibold">{site.name}</p>
                <p className="mt-1 max-w-sm text-sm text-white/85">
                  {site.tagline}
                </p>
              </div>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/85 transition-colors hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#9b2c2c]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-2">
              <a
                href={`https://wa.me/${site.founder.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/85 transition-colors hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#9b2c2c]"
              >
                {site.founder.name}, {site.founder.role}
              </a>
              <a
                href={`https://wa.me/${site.butler.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/85 transition-colors hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#9b2c2c]"
              >
                {site.butler.name}, {site.butler.role}
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

