"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type DockItem = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
};

interface DockProps {
  className?: string;
  items: DockItem[];
}

export default function Dock({ items, className }: DockProps) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = React.useState<number | null>(null);

  return (
    <nav
      aria-label="Primary"
      className={cn("flex w-full items-center justify-center", className)}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -2, 0] }}
        transition={
          reduce ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut" }
        }
        className={cn(
          "flex items-end gap-2 rounded-3xl border border-[#1a1a1a]/10 bg-background/85 px-3 py-2.5 shadow-lg backdrop-blur-2xl sm:gap-4 sm:px-4 sm:py-3"
        )}
        style={{
          transform: "perspective(600px) rotateX(10deg)",
        }}
      >
        {items.map((item, i) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const isHovered = hovered === i;
          const Icon = item.icon;

          return (
            <motion.div
              key={item.href}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              animate={
                reduce
                  ? undefined
                  : {
                      scale: isHovered ? 1.15 : 1,
                      rotate: isHovered ? -5 : 0,
                    }
              }
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative flex flex-col items-center"
            >
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                title={item.label}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "relative min-h-11 min-w-11 rounded-2xl transition-colors focus-visible:ring-2 focus-visible:ring-[#9b2c2c]",
                  isHovered && "shadow-lg shadow-primary/20"
                )}
              >
                <Icon
                  className={cn(
                    "size-5 transition-colors",
                    isActive ? "text-primary" : "text-foreground"
                  )}
                />
                {isHovered && (
                  <motion.span
                    layoutId="dock-glow"
                    className="absolute inset-0 rounded-2xl border border-primary/40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </Link>

              {isActive && (
                <motion.div
                  layoutId="dock-dot"
                  className="mt-1 h-1.5 w-1.5 rounded-full bg-primary"
                />
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </nav>
  );
}
