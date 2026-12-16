import Image from "next/image";
import { site } from "@/data/static/site";

type LogoVariant = "logo-only" | "full-logo" | "text-only";
type LogoTone = "putih" | "hitam" | "merah";

const DIMENSIONS: Record<LogoVariant, { width: number; height: number }> = {
  "logo-only": { width: 1080, height: 1010 },
  "full-logo": { width: 1080, height: 334 },
  "text-only": { width: 774, height: 322 },
};

export function BrandLogo({
  className = "h-8 w-8",
  variant = "logo-only",
  tone = "putih",
}: {
  className?: string;
  variant?: LogoVariant;
  tone?: LogoTone;
}) {
  const { width, height } = DIMENSIONS[variant];

  return (
    <Image
      src={`/logo/${variant}-${tone}.svg`}
      alt={`${site.name} logo`}
      width={width}
      height={height}
      unoptimized
      className={className}
    />
  );
}
