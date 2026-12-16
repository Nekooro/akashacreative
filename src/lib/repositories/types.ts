export const WORK_CATEGORIES = [
  "fullstack",
  "photography",
  "videography",
  "live-streaming",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];
export type MediaProvider = "local" | "supabase" | "gdrive" | "youtube" | "r2";
export type MediaType = "image" | "video";

export interface WorkMedia {
  id: string;
  workId: string;
  provider: MediaProvider;
  externalId: string;
  mediaType: MediaType;
  altText: string;
  sortOrder: number;
}

export interface Work {
  id: string;
  slug: string;
  title: string;
  category: WorkCategory;
  summary: string;
  contentMdx: string | null;
  clientName: string | null;
  projectYear: number | null;
  specs: Record<string, string[]>;
  isFeatured: boolean;
  published: boolean;
  media: WorkMedia[];
}

export interface WorkRepository {
  list(): Promise<Work[]>;
  listFeatured(): Promise<Work[]>;
  getBySlug(slug: string): Promise<Work | null>;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string | null;
  companyName: string | null;
  quote: string;
  workSlug: string | null;
  published: boolean;
  sortOrder: number;
}

export interface TestimonialRepository {
  listPublished(): Promise<Testimonial[]>;
}

export interface FounderConfig {
  name: string;
  role: string;
  whatsapp: string;
  quote: string;
  photoPath: string | null;
}

export interface ButlerConfig {
  name: string;
  role: string;
  whatsapp: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface AvailabilityConfig {
  acceptingProjects: boolean;
  label: string;
}

export interface SiteConfigData {
  founder: FounderConfig;
  butler: ButlerConfig;
  metrics: MetricItem[];
  availability: AvailabilityConfig;
}

export interface SiteConfigRepository {
  get(): Promise<SiteConfigData>;
}

export interface CategoryLabel {
  category: WorkCategory;
  label: string;
  short: string;
}

export const CATEGORY_LABELS: CategoryLabel[] = [
  { category: "fullstack", label: "Fullstack Architect", short: "Fullstack" },
  { category: "photography", label: "Photography", short: "Photo" },
  { category: "videography", label: "Videography", short: "Video" },
  { category: "live-streaming", label: "Live Streaming", short: "Live" },
];

export function categoryLabel(category: WorkCategory): string {
  return CATEGORY_LABELS.find((c) => c.category === category)?.label ?? category;
}
