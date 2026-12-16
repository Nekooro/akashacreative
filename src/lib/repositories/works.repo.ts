import { cacheLife } from "next/cache";
import { getSupabaseClient } from "@/lib/supabase/client";
import type {
  CategoryLabel,
  MediaProvider,
  MediaType,
  Work,
  WorkCategory,
  WorkMedia,
  WorkRepository,
} from "./types";

export const CATEGORY_LABELS: CategoryLabel[] = [
  { category: "fullstack", label: "Fullstack Architect", short: "Fullstack" },
  { category: "photography", label: "Photography", short: "Photo" },
  { category: "videography", label: "Videography", short: "Video" },
  { category: "live-streaming", label: "Live Streaming", short: "Live" },
];

export function categoryLabel(category: Work["category"]): string {
  return CATEGORY_LABELS.find((c) => c.category === category)?.label ?? category;
}

const media = (
  workId: string,
  id: string,
  externalId: string,
  altText: string,
  sortOrder: number
) => ({
  id,
  workId,
  provider: "local" as const,
  externalId,
  mediaType: "image" as const,
  altText,
  sortOrder,
});

// Hardcoded inventory mirroring the Supabase schema; swapped for the Supabase client in Phase 4.
const works: Work[] = [
  {
    id: "w-arasa-erp",
    slug: "arasa-self-hosted-erp",
    title: "Arasa Self-Hosted ERP & Commerce Suite",
    category: "fullstack",
    summary:
      "An end-to-end self-hosted business ecosystem for Arasa Store: POS cashier, e-commerce storefront, admin portal, inventory management, and production tracking, running on infrastructure the client owns.",
    contentMdx: null,
    clientName: "Arasa Store",
    projectYear: 2025,
    specs: {
      Modules: [
        "POS Cashier",
        "E-Commerce Storefront",
        "Admin Portal",
        "Inventory Management",
        "Production Tracking",
      ],
      Stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Linux"],
      Deployment: ["Self-hosted", "Deployment automation", "Full documentation & handover"],
    },
    isFeatured: true,
    published: true,
    media: [
      media("w-arasa-erp", "m-1", "/images/works/fullstack-01.png", "Arasa POS cashier interface on a counter terminal", 0),
      media("w-arasa-erp", "m-2", "/images/works/gallery-01.png", "Arasa inventory management dashboard", 1),
    ],
  },
  {
    id: "w-arasa-ops",
    slug: "arasa-operations-automation",
    title: "Arasa Operations & Automation Platform",
    category: "fullstack",
    summary:
      "An integrated internal suite for Arasa Store: Ngenteni digital waiting list, HR management system, the Arfee smart fee calculation engine, developer server management, and the Arasa WhatsApp Information Center.",
    contentMdx: null,
    clientName: "Arasa Store",
    projectYear: 2025,
    specs: {
      Modules: [
        "Ngenteni: digital waiting list app",
        "HR Management System",
        "Arfee: smart fee calculation engine",
        "Developer Server Management",
        "Arasa WhatsApp Information Center",
      ],
      Stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    },
    isFeatured: false,
    published: true,
    media: [
      media("w-arasa-ops", "m-1", "/images/works/fullstack-02.png", "Ngenteni digital waiting list interface on a tablet", 0),
      media("w-arasa-ops", "m-2", "/images/works/gallery-02.png", "Arfee fee calculation engine administration view", 1),
    ],
  },
  {
    id: "w-tapakswaka",
    slug: "tapakswaka-space-erp",
    title: "Tapakswaka Space ERP & Tour Platform",
    category: "fullstack",
    summary:
      "A brand landing page, end-to-end tour management system, and the Tapakswaka Space ERP for operational coordination: one platform from marketing to day-to-day operations.",
    contentMdx: null,
    clientName: "Tapakswaka",
    projectYear: 2025,
    specs: {
      Modules: [
        "Brand landing page",
        "End-to-end tour management",
        "Tapakswaka Space ERP",
      ],
      Stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    },
    isFeatured: false,
    published: true,
    media: [
      media("w-tapakswaka", "m-1", "/images/works/gallery-03.png", "Tapakswaka tour management scheduling view", 0),
    ],
  },
  {
    id: "w-lazisnu",
    slug: "lazisnu-sumokembangsri-portal",
    title: "LAZISNU Desa Sumokembangsri Digital Portal",
    category: "fullstack",
    summary:
      "The official organizational web platform for transparent community philanthropy, bringing program reporting and public information into one place.",
    contentMdx: null,
    clientName: "LAZISNU Desa Sumokembangsri",
    projectYear: 2025,
    specs: {
      Scope: [
        "Official organizational web platform",
        "Transparent community philanthropy",
        "Program reporting",
        "Public information",
      ],
      Stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    isFeatured: false,
    published: true,
    media: [
      media("w-lazisnu", "m-1", "/images/works/gallery-04.png", "LAZISNU Sumokembangsri public program reporting page", 0),
    ],
  },
  {
    id: "w-rexxy",
    slug: "rexxy-ai-professional-butler",
    title: "Rexxy: AI Professional Butler",
    category: "fullstack",
    summary:
      "An automated AI assistant and concierge workflow handling client inquiries, scheduling, and operational triage via WhatsApp. Built and operated in-house.",
    contentMdx: null,
    clientName: "Akasha Creative (Internal R&D)",
    projectYear: 2025,
    specs: {
      Capabilities: [
        "Client inquiry handling",
        "Scheduling",
        "Operational triage",
      ],
      Channel: ["WhatsApp"],
    },
    isFeatured: false,
    published: true,
    media: [
      media("w-rexxy", "m-1", "/images/works/fullstack-03.png", "Rexxy butler conversation flow on a phone screen", 0),
    ],
  },
  {
    id: "w-bydrive",
    slug: "bydrive-unified-cloud-storage",
    title: "ByDrive: Unified 5-in-1 Cloud Storage Engine",
    category: "fullstack",
    summary:
      "A storage aggregation system unifying five separate Google Drive accounts into a single seamless virtual drive interface. Built and operated in-house.",
    contentMdx: null,
    clientName: "Akasha Creative (Internal R&D)",
    projectYear: 2025,
    specs: {
      Capabilities: [
        "5-account Google Drive aggregation",
        "Single unified virtual drive interface",
      ],
    },
    isFeatured: false,
    published: true,
    media: [
      media("w-bydrive", "m-1", "/images/works/fullstack-04.png", "ByDrive unified virtual drive file browser", 0),
    ],
  },
  {
    id: "w-corporate-events",
    slug: "enterprise-corporate-event-documentation",
    title: "Enterprise & Corporate Event Documentation",
    category: "photography",
    summary:
      "Multi-scale corporate and institutional photography, ongoing since 2018, from intimate executive sessions to large institutional gatherings.",
    contentMdx: null,
    clientName: "Corporate & institutional clients",
    projectYear: 2025,
    specs: {
      Coverage: ["Corporate & institutional events", "Executive documentation", "2018 to Present"],
    },
    isFeatured: true,
    published: true,
    media: [
      media("w-corporate-events", "m-1", "/images/works/photography-01.png", "Corporate event documentation preview", 0),
      media("w-corporate-events", "m-2", "/images/works/gallery-04.png", "Executive session documentation preview", 1),
    ],
  },
  {
    id: "w-weddings",
    slug: "wedding-love-moments-archive",
    title: "Wedding & Love Moments Archive",
    category: "photography",
    summary:
      "Editorial wedding and intimate couple storytelling from an archive of 1,000+ documented events.",
    contentMdx: null,
    clientName: "Private clients",
    projectYear: 2025,
    specs: {
      Coverage: ["Weddings", "Intimate couple storytelling", "1,000+ events archive"],
    },
    isFeatured: false,
    published: true,
    media: [
      media("w-weddings", "m-1", "/images/works/photography-02.png", "Wedding couple portrait preview", 0),
    ],
  },
  {
    id: "w-aftermovie",
    slug: "corporate-profile-aftermovie-reel",
    title: "Corporate Profile & Event Aftermovie Reel",
    category: "videography",
    summary:
      "Cinematic company profiles and dynamic event recaps, with brand storytelling and a consistent look from shoot to grade.",
    contentMdx: null,
    clientName: "Corporate clients",
    projectYear: 2025,
    specs: {
      Formats: ["Corporate company profiles", "Event aftermovies", "Highlight reels"],
    },
    isFeatured: true,
    published: true,
    media: [
      media("w-aftermovie", "m-1", "/images/works/videography-01.png", "Corporate profile film preview", 0),
    ],
  },
  {
    id: "w-hybrid-broadcast",
    slug: "multi-cam-hybrid-conference-broadcast",
    title: "Multi-Cam Hybrid Conference Broadcast",
    category: "live-streaming",
    summary:
      "Multi-camera switching and low-latency delivery for hybrid seminars and conferences, with redundant encoding built into the signal path.",
    contentMdx: null,
    clientName: "Conference & seminar organizers",
    projectYear: 2025,
    specs: {
      Signal: ["Multi-camera switching", "Low-latency delivery", "Hybrid seminar & conference"],
    },
    isFeatured: true,
    published: true,
    media: [
      media("w-hybrid-broadcast", "m-1", "/images/works/live-01.png", "Hybrid conference broadcast control setup preview", 0),
    ],
  },
];

interface DbWorkMediaRow {
  id: string;
  work_id: string;
  provider: MediaProvider;
  external_id: string;
  media_type: MediaType;
  alt_text: string;
  sort_order: number;
}

interface DbWorkRow {
  id: string;
  slug: string;
  title: string;
  category: WorkCategory;
  summary: string;
  content_mdx: string | null;
  client_name: string | null;
  project_year: number | null;
  specs: Record<string, string[]> | null;
  is_featured: boolean;
  published: boolean;
  work_media?: DbWorkMediaRow[] | null;
}

function mapMedia(row: DbWorkMediaRow): WorkMedia {
  return {
    id: row.id,
    workId: row.work_id,
    provider: row.provider,
    externalId: row.external_id,
    mediaType: row.media_type,
    altText: row.alt_text,
    sortOrder: row.sort_order,
  };
}

function mapWork(row: DbWorkRow): Work {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    summary: row.summary,
    contentMdx: row.content_mdx,
    clientName: row.client_name,
    projectYear: row.project_year,
    specs: row.specs ?? {},
    isFeatured: row.is_featured,
    published: row.published,
    media: (row.work_media ?? []).map(mapMedia),
  };
}

const WORK_SELECT =
  "id, slug, title, category, summary, content_mdx, client_name, project_year, specs, is_featured, published, work_media(id, work_id, provider, external_id, media_type, alt_text, sort_order)";

export const worksRepository: WorkRepository = {
  async list() {
    "use cache";
    cacheLife("minutes");
    const supabase = getSupabaseClient();
    if (!supabase) return works.filter((w) => w.published);

    const { data, error } = await supabase
      .from("works")
      .select(WORK_SELECT)
      .eq("published", true)
      .order("sort_order", { ascending: true });

    if (error || !data) {
      if (error) {
        console.error("[works.repo] Supabase list failed:", error.message);
      }
      return works.filter((w) => w.published);
    }

    return (data as DbWorkRow[]).map(mapWork);
  },
  async listFeatured() {
    "use cache";
    cacheLife("minutes");
    const supabase = getSupabaseClient();
    if (!supabase) return works.filter((w) => w.published && w.isFeatured);

    const { data, error } = await supabase
      .from("works")
      .select(WORK_SELECT)
      .eq("published", true)
      .eq("is_featured", true)
      .order("sort_order", { ascending: true });

    if (error || !data) {
      if (error) {
        console.error("[works.repo] Supabase listFeatured failed:", error.message);
      }
      return works.filter((w) => w.published && w.isFeatured);
    }

    return (data as DbWorkRow[]).map(mapWork);
  },
  async getBySlug(slug: string) {
    "use cache";
    cacheLife("minutes");
    const supabase = getSupabaseClient();
    if (!supabase) {
      return works.find((w) => w.published && w.slug === slug) ?? null;
    }

    const { data, error } = await supabase
      .from("works")
      .select(WORK_SELECT)
      .eq("published", true)
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.error("[works.repo] Supabase getBySlug failed:", error.message);
      return works.find((w) => w.published && w.slug === slug) ?? null;
    }

    return data ? mapWork(data as DbWorkRow) : null;
  },
};
