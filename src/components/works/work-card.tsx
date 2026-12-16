import Image from "next/image";
import Link from "next/link";
import { categoryLabel } from "@/lib/repositories/works.repo";
import { coverOf, resolveMediaUrl } from "@/lib/media";
import type { Work } from "@/lib/repositories/types";

export function WorkCard({ work }: { work: Work }) {
  const cover = coverOf(work);

  return (
    <Link
      href={`/works/${work.slug}`}
      className="bento-card bento-card-link group flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f0ebe8]">
        {cover ? (
          <Image
            src={resolveMediaUrl(cover)}
            alt={cover.altText}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-mono text-xs text-[#9b2c2c]">
          {categoryLabel(work.category)}
        </p>
        <h3 className="text-lg font-semibold text-[#1a1a1a]">
          {work.title}
        </h3>
        <p className="text-sm leading-relaxed text-[#57534e] line-clamp-3">
          {work.summary}
        </p>
        <p className="mt-auto pt-3 font-mono text-xs text-[#57534e]">
          {work.clientName ?? "Confidential"}
          {work.projectYear ? ` · ${work.projectYear}` : ""}
        </p>
      </div>
    </Link>
  );
}