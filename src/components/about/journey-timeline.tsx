"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const IOS_EASE = [0.22, 1, 0.36, 1] as const;

export interface JourneyNode {
  id: string;
  year: string;
  title: string;
  shortDesc: string;
  handNote: string;
  behindTitle: string;
  behindStory: string;
  tags: string[];
}

const JOURNEY_NODES: JourneyNode[] = [
  {
    id: "2016",
    year: "2016",
    title: "Graphic Design",
    shortDesc: "Illustrator, banners & photo manipulation",
    handNote: "started out of boredom at school",
    behindTitle: "How Illustrator & Lightroom started it all",
    behindStory:
      "It began out of boredom at school when I was first introduced to Adobe Illustrator and Lightroom. What started as a hobby making banners and vector layouts turned serious fast, expanding into social media visuals and detailed photo manipulation.",
    tags: ["Adobe Illustrator", "Lightroom", "Social Visuals", "Photo Manipulation"],
  },
  {
    id: "2018",
    year: "2018",
    title: "Photography & Live",
    shortDesc: "From a friend's akad to 1,000+ events",
    handNote: "needed real photos to practice editing",
    behindTitle: "Why I picked up a camera in the first place",
    behindStory:
      "I needed raw photos to practice Lightroom editing, so a friend asked me to help shoot their akad ceremony. One favour turned into weddings, corporate events, trip documentation, and multi-cam live broadcasts, growing into an archive of 1,000+ documented events.",
    tags: ["Weddings", "Corporate Events", "Trip Docs", "Multi-Cam Live"],
  },
  {
    id: "2025",
    year: "2025",
    title: "Fullstack Systems",
    shortDesc: "LAZISNU portal & Arasa Store ERP",
    handNote: "AI pushed me beyond pixels",
    behindTitle: "From AI photo manipulation to production software",
    behindStory:
      "Watching AI move fast pushed me to try AI photo manipulation, and that sparked a bigger thought: software could do far more than generate images. I built the web portal for LAZISNU Desa Sumokembangsri, then Arasa Store trusted me to build fullstack operations and self-hosted ERP systems.",
    tags: ["LAZISNU Portal", "Arasa Store ERP", "Next.js & PostgreSQL", "Self-Hosted"],
  },
  {
    id: "now",
    year: "Now",
    title: "IT Architect + Dasamuka",
    shortDesc: "End-to-end systems with in-house AI",
    handNote: "never wanted to fall behind in tech",
    behindTitle: "Architecting systems with Team Dasamuka",
    behindStory:
      "Driven by high curiosity in technology since childhood, I now design and ship end-to-end architectures alongside Dasamuka, a custom AI agent team I built myself. Design taught me clarity, live shoots taught me reliability under pressure, and code ties everything into systems clients own.",
    tags: ["IT Architecture", "Dasamuka AI Team", "Zero Lock-In", "Visual + Code"],
  },
];

export function JourneyTimeline() {
  const [activeId, setActiveId] = useState<string>("2016");
  const reduce = useReducedMotion();
  const active =
    JOURNEY_NODES.find((node) => node.id === activeId) ?? JOURNEY_NODES[0];

  return (
    <div className="space-y-10">
      {/* Desktop & Tablet: Horizontal Alternating Zig-Zag Timeline */}
      <div className="hidden md:block">
        <div className="relative py-8">
          {/* Central horizontal axis line */}
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-[#1a1a1a]/25"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-3 size-2 -translate-y-1/2 rounded-full bg-[#1a1a1a]/30"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 right-3 size-2 -translate-y-1/2 rounded-full bg-[#1a1a1a]/30"
          />

          <div className="relative grid grid-cols-4 gap-4">
            {JOURNEY_NODES.map((node, idx) => {
              const isTop = idx % 2 === 0;
              const isActive = node.id === activeId;

              return (
                <div
                  key={node.id}
                  className="grid grid-rows-[1fr_32px_1fr] items-center justify-items-center"
                >
                  {/* Top slot */}
                  {isTop ? (
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(node.id)}
                      className="group flex flex-col items-center text-center outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c] rounded-lg px-2 py-1"
                    >
                      <span
                        className={cn(
                          "font-mono text-xs font-bold uppercase tracking-wider transition-colors",
                          isActive
                            ? "text-[#9b2c2c]"
                            : "text-[#1a1a1a] group-hover:text-[#9b2c2c]"
                        )}
                      >
                        {node.title}
                      </span>
                      <span className="mt-1 max-w-[180px] text-xs leading-snug text-[#57534e]">
                        {node.shortDesc}
                      </span>
                      {/* Stem + terminal ring */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-3 size-2.5 rounded-full border-2 transition-colors",
                          isActive
                            ? "border-[#9b2c2c] bg-[#faf7f5]"
                            : "border-[#1a1a1a]/40 bg-[#f0ebe8] group-hover:border-[#9b2c2c]"
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className="h-7 w-px bg-[#1a1a1a]/25"
                      />
                    </button>
                  ) : (
                    <div className="flex flex-col items-center justify-end self-end pb-2">
                      <span className="font-display text-lg font-bold text-[#1a1a1a]">
                        {node.year}
                      </span>
                    </div>
                  )}

                  {/* Center axis node */}
                  <button
                    type="button"
                    aria-label={`Select ${node.year}: ${node.title}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveId(node.id)}
                    className="relative z-10 flex size-8 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]"
                  >
                    <span
                      className={cn(
                        "size-4 rounded-full border-2 transition-all duration-200",
                        isActive
                          ? "scale-125 border-[#9b2c2c] bg-[#9b2c2c] shadow-sm"
                          : "border-[#1a1a1a]/45 bg-[#f0ebe8] hover:border-[#9b2c2c]"
                      )}
                    />
                  </button>

                  {/* Bottom slot */}
                  {!isTop ? (
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveId(node.id)}
                      className="group flex flex-col items-center text-center outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c] rounded-lg px-2 py-1"
                    >
                      <span
                        aria-hidden="true"
                        className="h-7 w-px bg-[#1a1a1a]/25"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mb-3 size-2.5 rounded-full border-2 transition-colors",
                          isActive
                            ? "border-[#9b2c2c] bg-[#faf7f5]"
                            : "border-[#1a1a1a]/40 bg-[#f0ebe8] group-hover:border-[#9b2c2c]"
                        )}
                      />
                      <span
                        className={cn(
                          "font-mono text-xs font-bold uppercase tracking-wider transition-colors",
                          isActive
                            ? "text-[#9b2c2c]"
                            : "text-[#1a1a1a] group-hover:text-[#9b2c2c]"
                        )}
                      >
                        {node.title}
                      </span>
                      <span className="mt-1 max-w-[180px] text-xs leading-snug text-[#57534e]">
                        {node.shortDesc}
                      </span>
                    </button>
                  ) : (
                    <div className="flex flex-col items-center justify-start self-start pt-2">
                      <span className="font-display text-lg font-bold text-[#1a1a1a]">
                        {node.year}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile: Clean Vertical Selector Timeline */}
      <div className="relative space-y-3 border-l-2 border-[#1a1a1a]/20 pl-5 md:hidden">
        {JOURNEY_NODES.map((node) => {
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(node.id)}
              className={cn(
                "relative flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c]",
                isActive
                  ? "border-[#9b2c2c] bg-[#faf7f5]"
                  : "border-[#1a1a1a]/10 bg-[#faf7f5]/60"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[27px] size-3 rounded-full border-2",
                  isActive
                    ? "border-[#9b2c2c] bg-[#9b2c2c]"
                    : "border-[#1a1a1a]/40 bg-[#f0ebe8]"
                )}
              />
              <div>
                <p className="font-mono text-xs font-bold text-[#9b2c2c]">
                  {node.year}
                </p>
                <p className="text-sm font-semibold text-[#1a1a1a]">
                  {node.title}
                </p>
              </div>
              <span className="font-mono text-xs text-[#57534e]">
                {isActive ? "Reading" : "Read ›"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Behind the Story Panel */}
      <AnimatePresence mode="wait">
        <motion.article
          key={active.id}
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduce ? 0 : 0.25, ease: IOS_EASE }}
          className="bento-card p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1a1a1a]/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#9b2c2c] px-3 py-1 font-mono text-xs font-medium text-white">
                {active.year}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-[#57534e]">
                Behind the story
              </span>
            </div>
            <span className="hand text-xl text-[#9b2c2c] sm:text-2xl">
              {active.handNote}
            </span>
          </div>

          <h3 className="mt-6 font-sans text-2xl font-bold tracking-tight text-[#1a1a1a] sm:text-3xl">
            {active.behindTitle}
          </h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#57534e]">
            {active.behindStory}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {active.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[#1a1a1a]/15 bg-[#faf7f5] px-3 py-1 font-mono text-xs text-[#1a1a1a]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
