import { cacheLife } from "next/cache";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { Testimonial, TestimonialRepository } from "./types";

interface DbTestimonialRow {
  id: string;
  client_name: string;
  client_role: string | null;
  company_name: string | null;
  quote: string;
  work_slug: string | null;
  published: boolean;
  sort_order: number;
}

function mapRow(row: DbTestimonialRow): Testimonial {
  return {
    id: row.id,
    clientName: row.client_name,
    clientRole: row.client_role,
    companyName: row.company_name,
    quote: row.quote,
    workSlug: row.work_slug,
    published: row.published,
    sortOrder: row.sort_order,
  };
}

export const testimonialsRepository: TestimonialRepository = {
  async listPublished() {
    "use cache";
    cacheLife("minutes");
    const supabase = getSupabaseClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("testimonials")
      .select(
        "id, client_name, client_role, company_name, quote, work_slug, published, sort_order"
      )
      .eq("published", true)
      .order("sort_order", { ascending: true });

    if (error || !data) {
      if (error) {
        console.error("[testimonials.repo] Supabase query failed:", error.message);
      }
      return [];
    }

    return (data as DbTestimonialRow[]).map(mapRow);
  },
};
