"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { resolveMediaUrl, resolveVideoEmbedUrl } from "@/lib/media";
import type { WorkMedia } from "@/lib/repositories/types";

export function MediaGallery({ media }: { media: WorkMedia[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sorted = [...media].sort((a, b) => a.sortOrder - b.sortOrder);
  const active = openIndex === null ? null : sorted[openIndex];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((item, index) => (
          <Dialog key={item.id} open={openIndex === index} onOpenChange={(o) => setOpenIndex(o ? index : null)}>
            <DialogTrigger
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-[#292524] text-left outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
            >
              <Image
                src={resolveMediaUrl(item)}
                alt={item.altText}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1c1917]/90 to-transparent p-3 pt-8 text-sm text-white">
                {item.altText}
              </span>
            </DialogTrigger>
            <DialogContent className="max-h-[90svh] max-w-[calc(100vw-2rem)] overflow-y-auto sm:max-w-4xl">
              {active ? (
                <>
                  <DialogTitle className="sr-only">{active.altText}</DialogTitle>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#292524]">
                    {active.mediaType === "video" ? (
                      (() => {
                        const embedUrl = resolveVideoEmbedUrl(active);
                        if (!embedUrl) return null;
                        return active.provider === "local" ||
                          active.provider === "supabase" ? (
                          <video
                            src={embedUrl}
                            controls
                            className="h-full w-full object-contain"
                            aria-label={active.altText}
                          />
                        ) : (
                          <iframe
                            src={embedUrl}
                            title={active.altText}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="h-full w-full border-0"
                          />
                        );
                      })()
                    ) : (
                      <Image
                        src={resolveMediaUrl(active)}
                        alt={active.altText}
                        fill
                        sizes="100vw"
                        className="object-contain"
                      />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{active.altText}</p>
                </>
              ) : null}
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
