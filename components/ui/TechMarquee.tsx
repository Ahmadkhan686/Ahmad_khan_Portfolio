"use client";

import { useReducedMotion } from "motion/react";

const items = [
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "GraphQL",
  "REST APIs",
  "Shopify",
  "JWT",
  "Performance",
  "Automation",
];

export function TechMarquee() {
  const reduceMotion = useReducedMotion();
  const row = [...items, ...items];

  return (
    <section
      aria-label="Technology focus areas"
      className="overflow-x-hidden border-y border-stroke bg-panel py-3 sm:py-4"
    >
      <div
        className={`flex w-max gap-2 px-2 sm:gap-3 sm:px-0 ${
          reduceMotion ? "" : "animate-marquee"
        }`}
      >
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-canvas/70 px-3 py-1.5 text-xs font-medium text-content-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
