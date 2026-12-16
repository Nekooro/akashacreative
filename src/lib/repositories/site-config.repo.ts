import { cacheLife } from "next/cache";
import { metrics as staticMetrics, site } from "@/data/static/site";
import { getSupabaseClient } from "@/lib/supabase/client";
import type {
  AvailabilityConfig,
  ButlerConfig,
  FounderConfig,
  MetricItem,
  SiteConfigData,
  SiteConfigRepository,
} from "./types";

const DEFAULT_CONFIG: SiteConfigData = {
  founder: {
    name: site.founder.name,
    role: site.founder.role,
    whatsapp: site.founder.whatsapp,
    quote: site.founder.quote,
    photoPath: site.founder.photoPath,
  },
  butler: {
    name: site.butler.name,
    role: site.butler.role,
    whatsapp: site.butler.whatsapp,
  },
  metrics: staticMetrics,
  availability: {
    acceptingProjects: true,
    label: `${site.name}: taking on new projects`,
  },
};

export const siteConfigRepository: SiteConfigRepository = {
  async get() {
    "use cache";
    cacheLife("minutes");
    const supabase = getSupabaseClient();
    if (!supabase) return DEFAULT_CONFIG;

    const { data, error } = await supabase
      .from("site_configs")
      .select("key, value")
      .in("key", ["founder", "butler", "metrics", "availability"]);

    if (error || !data) {
      if (error) {
        console.error("[site-config.repo] Supabase query failed:", error.message);
      }
      return DEFAULT_CONFIG;
    }

    const byKey = new Map<string, unknown>(
      data.map((row: { key: string; value: unknown }) => [row.key, row.value])
    );

    const founder = byKey.get("founder") as Partial<FounderConfig> | undefined;
    const butler = byKey.get("butler") as Partial<ButlerConfig> | undefined;
    const metrics = byKey.get("metrics") as MetricItem[] | undefined;
    const availability = byKey.get("availability") as
      | Partial<AvailabilityConfig>
      | undefined;

    return {
      founder: { ...DEFAULT_CONFIG.founder, ...founder },
      butler: { ...DEFAULT_CONFIG.butler, ...butler },
      metrics: Array.isArray(metrics) && metrics.length > 0 ? metrics : DEFAULT_CONFIG.metrics,
      availability: { ...DEFAULT_CONFIG.availability, ...availability },
    };
  },
};
