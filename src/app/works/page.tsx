import type { Metadata } from "next";
import { worksRepository } from "@/lib/repositories/works.repo";
import { WorksGrid } from "@/components/works/works-grid";
import { Sheet } from "@/components/ui/sheet";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Works",
  description:
    "Selected work by Akasha Creative across fullstack software, photography, videography, and live streaming.",
  alternates: { canonical: "/works" },
};

export default async function WorksPage() {
  const works = await worksRepository.list();

  return (
    <main id="main" className="w-full">
      <Sheet tone="paper">
        <div className="mx-auto w-full max-w-5xl">
          <p className="font-mono text-sm uppercase tracking-widest text-[#9b2c2c]">Our works</p>
          <h1 className="mt-4 text-4xl leading-[0.98] sm:text-6xl lg:text-7xl">
            Work we are willing to sign.
          </h1>
          <p className="hand mt-4 text-2xl sm:text-3xl">
            platforms we shipped, productions we delivered
          </p>
        </div>
      </Sheet>

      <Sheet tone="night" morph>
        <div className="mx-auto w-full max-w-6xl">
          <WorksGrid works={works} />
        </div>
      </Sheet>
    </main>
  );
}
