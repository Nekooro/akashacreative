import type { WorkMedia } from "@/lib/repositories/types";

export function resolveStorageUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const clean = pathOrUrl.replace(/^\/+/, "");
  if (!base) return `/${clean}`;
  return `${base}/storage/v1/object/public/media/${clean}`;
}

// Single entry point for media URLs. Raw provider URLs must not leak into UI components.
export function resolveMediaUrl(media: WorkMedia): string {
  switch (media.provider) {
    case "supabase":
      return resolveStorageUrl(media.externalId);
    case "gdrive":
      return `/api/media/gdrive/${media.externalId}`;
    case "r2":
      return `/api/media/r2/${media.externalId}`;
    case "youtube":
      return `https://img.youtube.com/vi/${media.externalId}/maxresdefault.jpg`;
    case "local":
    default:
      return media.externalId;
  }
}

export function resolveVideoEmbedUrl(media: WorkMedia): string | null {
  if (media.mediaType !== "video") return null;
  if (media.provider === "youtube") {
    return `https://www.youtube-nocookie.com/embed/${media.externalId}`;
  }
  if (media.provider === "supabase") {
    return resolveStorageUrl(media.externalId);
  }
  if (media.provider === "local") return media.externalId;
  return null;
}

export function coverOf<T extends { media: WorkMedia[] }>(work: T): WorkMedia | null {
  const images = work.media
    .filter((m) => m.mediaType === "image")
    .sort((a, b) => a.sortOrder - b.sortOrder);
  return images[0] ?? null;
}
