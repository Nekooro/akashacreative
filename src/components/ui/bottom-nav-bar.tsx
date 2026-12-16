"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type NavItem = {
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  href: string;
};

const LABEL_WIDTH = 84;

type BottomNavBarProps = {
  items: NavItem[];
  className?: string;
  stickyBottom?: boolean;
};

export function BottomNavBar({
  items,
  className,
  stickyBottom = false,
}: BottomNavBarProps) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  return (
    <motion.nav
      initial={reduce ? false : { scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 26 }}
      aria-label="Primary"
      className={cn(
        "flex h-[52px] max-w-full items-center gap-0.5 rounded-full border border-[#1a1a1a]/15 bg-[#9b2c2c]/90 p-1.5 shadow-xl shadow-black/30 backdrop-blur-md sm:gap-1 sm:p-2",
        stickyBottom && "fixed inset-x-0 bottom-4 mx-auto z-20 w-fit",
        className
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            aria-label={item.label}
            className={cn(
              "relative flex min-h-11 min-w-11 items-center justify-center rounded-full px-2.5 py-2 transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#9b2c2c] sm:px-3",
              isActive
                ? "gap-2 bg-[#9b2c2c] text-white"
                : "bg-transparent text-[#faf7f5]/90 hover:bg-white/15 hover:text-white"
            )}
          >
            <motion.span
              whileTap={reduce ? undefined : { scale: 0.97 }}
              className="flex items-center"
            >
              <Icon
                size={22}
                strokeWidth={2}
                aria-hidden
                className="transition-colors duration-200"
              />

              <motion.div
                initial={false}
                animate={{
                  width: reduce
                    ? undefined
                    : isActive
                      ? `${LABEL_WIDTH}px`
                      : "0px",
                  opacity: isActive ? 1 : 0,
                  marginLeft: reduce ? undefined : isActive ? "8px" : "0px",
                }}
                style={reduce ? { width: isActive ? `${LABEL_WIDTH}px` : "0px" } : undefined}
                transition={{
                  width: { type: "spring", stiffness: 350, damping: 32 },
                  opacity: { duration: reduce ? 0 : 0.19 },
                  marginLeft: { duration: reduce ? 0 : 0.19 },
                }}
                className="flex max-w-[84px] items-center overflow-hidden"
              >
                <span
                  className={cn(
                    "text-xs leading-[1.9] overflow-hidden text-ellipsis whitespace-nowrap font-medium select-none transition-opacity duration-200",
                    isActive ? "opacity-100" : "opacity-0"
                  )}
                  title={item.label}
                >
                  {item.label}
                </span>
              </motion.div>
            </motion.span>
          </Link>
        );
      })}
    </motion.nav>
  );
}

export default BottomNavBar;