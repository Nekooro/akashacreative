interface ToolItem {
  name: string;
  mark: string;
  category: string;
}

const TOOLS: ToolItem[] = [
  { name: "Adobe Illustrator", mark: "Ai", category: "Vector" },
  { name: "Photoshop", mark: "Ps", category: "Retouch" },
  { name: "Lightroom", mark: "Lr", category: "Color" },
  { name: "Premiere Pro", mark: "Pr", category: "Edit" },
  { name: "After Effects", mark: "Ae", category: "Motion" },
  { name: "DaVinci Resolve", mark: "Dr", category: "Grade" },
  { name: "Node.js", mark: "Nj", category: "Runtime" },
  { name: "TypeScript", mark: "TS", category: "Language" },
  { name: "Next.js", mark: "Nx", category: "Framework" },
  { name: "PostgreSQL", mark: "Pg", category: "Database" },
  { name: "Docker", mark: "Dk", category: "Infra" },
  { name: "Cloudflare", mark: "Cf", category: "Edge" },
];

function ToolBadge({ tool }: { tool: ToolItem }) {
  return (
    <div className="group flex shrink-0 items-center gap-3 rounded-2xl border border-[#1a1a1a]/10 bg-white px-4 py-2.5 shadow-sm transition-colors hover:border-[#9b2c2c]/35">
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-xl bg-[#1a1a1a] font-mono text-xs font-bold tracking-tight text-[#faf7f5] transition-colors group-hover:bg-[#9b2c2c]"
      >
        {tool.mark}
      </span>
      <div className="pr-1">
        <p className="whitespace-nowrap text-sm font-semibold text-[#1a1a1a]">
          {tool.name}
        </p>
        <p className="font-hand text-base leading-none text-[#9b2c2c]">
          {tool.category}
        </p>
      </div>
    </div>
  );
}

export function ToolsMarquee() {
  return (
    <div className="mt-12 border-t border-[#1a1a1a]/10 pt-8 lg:mt-14">
      <div className="mb-5 flex flex-wrap items-baseline gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-[#57534e]">
          Apps &amp; stack we use
        </p>
        <span className="hand text-xl text-[#9b2c2c]">
          what&apos;s on our dock
        </span>
      </div>

      <div
        className="tools-marquee-viewport relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div className="tools-marquee-track flex w-max gap-3 py-1">
          {TOOLS.map((tool) => (
            <ToolBadge key={`a-${tool.name}`} tool={tool} />
          ))}
          <div aria-hidden="true" className="contents motion-reduce:hidden">
            {TOOLS.map((tool) => (
              <ToolBadge key={`b-${tool.name}`} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
