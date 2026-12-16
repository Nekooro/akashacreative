import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabel } from "@/lib/repositories/types";
import { worksRepository } from "@/lib/repositories/works.repo";
import { MediaGallery } from "@/components/works/media-gallery";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/data/static/site";

interface WorkDetailProps {
  params: Promise<{ slug: string }>;
}

// Fully prerendered via generateStaticParams; params access is not a real
// blocking fetch, so allow a blocking route instead of an empty shell.
export const instant = false;

export async function generateStaticParams() {
  const works = await worksRepository.list();
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const work = await worksRepository.getBySlug(slug);
  if (!work) return {};
  return {
    title: work.title,
    description: work.summary,
    alternates: { canonical: `/works/${work.slug}` },
    openGraph: {
      type: "article",
      title: work.title,
      description: work.summary,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const work = await worksRepository.getBySlug(slug);
  if (!work) notFound();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: work.title,
      description: work.summary,
      category: categoryLabel(work.category),
      creator: { "@id": `${site.url}/#organization` },
      dateCreated: work.projectYear ? String(work.projectYear) : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Works", item: `${site.url}/works` },
        { "@type": "ListItem", position: 3, name: work.title, item: `${site.url}/works/${work.slug}` },
      ],
    },
  ];

  return (
    <main id="main" className="mx-auto w-full max-w-6xl px-5 pt-10 pb-16 sm:px-6 md:py-28">
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/works" className="transition-colors hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]">
          ← All works
        </Link>
      </nav>

      <header className="mt-8">
        <p className="font-mono text-sm text-[#57534e]">
          {categoryLabel(work.category)}
          {work.projectYear ? ` · ${work.projectYear}` : ""}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
          {work.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {work.summary}
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="sr-only">Gallery</h2>
          <MediaGallery media={work.media} />
        </div>
        <aside className="space-y-8">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#57534e]">Project</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Client</dt>
                <dd className="mt-1">{work.clientName ?? "Confidential"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Year</dt>
                <dd className="mt-1">{work.projectYear ?? "N/A"}</dd>
              </div>
            </dl>
          </div>
          {Object.entries(work.specs).map(([group, items]) => (
            <div key={group}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[#57534e]">{group}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {items.map((item) => (
                  <li key={item} className="font-mono text-xs leading-relaxed text-foreground/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </main>
  );
}
