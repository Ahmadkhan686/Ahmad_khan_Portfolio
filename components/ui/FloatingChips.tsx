"use client";

import { motion, useReducedMotion } from "motion/react";

type Chip = {
  label: string;
  className: string;
  duration: number;
};

const chips: Chip[] = [
  { label: "Next.js", className: "left-[-6%] top-[8%]", duration: 6.5 },
  { label: "Node.js", className: "right-[-8%] top-[28%]", duration: 7.2 },
  { label: "MongoDB", className: "bottom-[22%] left-[-10%]", duration: 8 },
  { label: "APIs", className: "bottom-[8%] right-[-4%]", duration: 6.8 },
];

/** Floating labels around hero media. */
export function FloatingChips() {
  const reduceMotion = useReducedMotion();

  return (
    <ul aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden sm:block">
      {chips.map((chip) => {
        const content = (
          <span className="rounded-md border border-stroke bg-canvas/90 px-2.5 py-1 text-[11px] font-medium text-content-soft shadow-[0_10px_30px_-18px_rgba(15,23,42,0.7)] backdrop-blur-sm">
            {chip.label}
          </span>
        );

        if (reduceMotion) {
          return (
            <li key={chip.label} className={`absolute ${chip.className}`}>
              {content}
            </li>
          );
        }

        return (
          <motion.li
            key={chip.label}
            className={`absolute ${chip.className}`}
            animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
            transition={{
              duration: chip.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {content}
          </motion.li>
        );
      })}
    </ul>
  );
}
