"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const IOS_EASE = [0.22, 1, 0.36, 1] as const;

function parseMetric(raw: string): {
  target: number;
  suffix: string;
  useGrouping: boolean;
} {
  const match = raw.match(/^([\d,]+)(.*)$/);
  if (!match) {
    return { target: 0, suffix: raw, useGrouping: false };
  }
  const numPart = match[1];
  const suffix = match[2] ?? "";
  return {
    target: Number(numPart.replace(/,/g, "")),
    suffix,
    useGrouping: numPart.includes(","),
  };
}

export function CountUpMetric({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const { target, suffix, useGrouping } = parseMetric(value);
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (reduce || !inView || target === 0) return;

    const controls = animate(0, target, {
      duration: 1.15,
      ease: IOS_EASE,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        const formatted = useGrouping
          ? rounded.toLocaleString("en-US")
          : String(rounded);
        setDisplay(`${formatted}${suffix}`);
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [inView, reduce, suffix, target, useGrouping, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
