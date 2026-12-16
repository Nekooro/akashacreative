"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const IOS_EASE = [0.22, 1, 0.36, 1] as const;

export function PenSwoosh({
  children,
  className = "",
  delay = 0.15,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-[1]">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-2.5 left-0 h-3 w-full overflow-visible text-[#9b2c2c]"
      >
        <motion.path
          d="M3 12.5C48 6.2 132 4.5 216 9.8C184 11.8 142 13.5 112 14.8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.75, delay, ease: IOS_EASE }
          }
        />
      </svg>
    </span>
  );
}

export function PenOval({
  children,
  className = "",
  delay = 0.25,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={`relative inline-block px-2 py-0.5 ${className}`}>
      <span className="relative z-[1]">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 180 76"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible text-[#9b2c2c]/80"
      >
        <motion.path
          d="M28 14C72 3 152 6 171 31C186 52 146 71 92 71C36 71 4 54 11 32C16 15 58 9 102 12"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.85, delay, ease: IOS_EASE }
          }
        />
      </svg>
    </span>
  );
}

export function PenArrowNote({
  label,
  direction = "right",
  className = "",
}: {
  label: string;
  direction?: "left" | "right" | "down";
  className?: string;
}) {
  const reduce = useReducedMotion();

  const pathD =
    direction === "left"
      ? "M54 8C34 4 18 12 8 24M8 24L16 20M8 24L11 15"
      : direction === "down"
        ? "M14 4C18 18 16 28 12 38M12 38L6 31M12 38L19 32"
        : "M4 12C24 4 40 12 50 24M50 24L41 21M50 24L47 15";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-hand text-xl text-[#9b2c2c] sm:text-2xl ${className}`}
    >
      {direction === "left" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 60 32"
          fill="none"
          className="h-6 w-10 shrink-0 overflow-visible"
        >
          <motion.path
            d={pathD}
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={reduce ? { duration: 0 } : { duration: 0.65, ease: IOS_EASE }}
          />
        </svg>
      ) : null}
      <span>{label}</span>
      {direction !== "left" ? (
        <svg
          aria-hidden="true"
          viewBox={direction === "down" ? "0 0 28 44" : "0 0 56 32"}
          fill="none"
          className={
            direction === "down"
              ? "h-8 w-6 shrink-0 overflow-visible"
              : "h-6 w-10 shrink-0 overflow-visible"
          }
        >
          <motion.path
            d={pathD}
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={reduce ? { duration: 0 } : { duration: 0.65, ease: IOS_EASE }}
          />
        </svg>
      ) : null}
    </span>
  );
}
