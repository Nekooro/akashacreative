"use client";

import { useState } from "react";
import { WorkCard } from "./work-card";
import { CATEGORY_LABELS } from "@/lib/repositories/works.repo";
import type { Work, WorkCategory } from "@/lib/repositories/types";
import { cn } from "@/lib/utils";

type Filter = "all" | WorkCategory;

export function WorksGrid({ works }: { works: Work[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered =
    filter === "all" ? works : works.filter((w) => w.category === filter);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter works by category"
        className="flex flex-wrap gap-2"
      >
        {(["all", ...CATEGORY_LABELS.map((c) => c.category)] as Filter[]).map(
          (value) => {
            const label =
              value === "all"
                ? "All"
                : CATEGORY_LABELS.find((c) => c.category === value)?.short ?? value;
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(value)}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]",
                  active
                    ? "border-[#9b2c2c] bg-[#9b2c2c] text-white"
                    : "border-[#1a1a1a]/15 bg-transparent text-[#57534e] hover:border-[#9b2c2c] hover:text-[#1a1a1a]"
                )}
              >
                {label}
              </button>
            );
          }
        )}
      </div>

      <p className="mt-4 font-mono text-xs text-muted-foreground" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "work" : "works"}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((work) => (
          <WorkCard key={work.id} work={work} />
        ))}
      </div>
    </div>
  );
}
