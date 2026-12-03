"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ProjectArchitecture as Architecture } from "@/data/projects";
import { easeOut, fadeUp } from "@/lib/motion";
import { TiltCard } from "@/components/ui/TiltCard";

export function ProjectArchitecture({
  architecture,
}: {
  architecture: Architecture;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="architecture-heading" className="mt-16">
      <h2
        id="architecture-heading"
        className="text-2xl font-semibold tracking-tight text-content"
      >
        {architecture.title}
      </h2>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-content-soft sm:text-base">
        {architecture.description}
      </p>

      <ol
        className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-stretch"
        style={{ perspective: 1200 }}
      >
        {architecture.layers.map((layer, index) => (
          <motion.li
            key={layer.title}
            className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.45, ease: easeOut, delay: index * 0.08 }}
          >
            <TiltCard className="h-full flex-1" maxTilt={6} scale={1.02} glare={false}>
              <div
                className="h-full rounded-lg border border-stroke bg-surface p-4 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.55)]"
                style={{
                  transform: reduceMotion
                    ? undefined
                    : `translateZ(${12 + index * 4}px)`,
                }}
              >
                <h3 className="text-sm font-semibold text-content">{layer.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {layer.items.map((item) => (
                    <li key={item} className="text-sm text-content-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
            {index < architecture.layers.length - 1 ? (
              <div className="flex justify-center text-accent lg:px-1" aria-hidden="true">
                <ArrowDown className="h-4 w-4 lg:hidden" />
                <ArrowRight className="hidden h-4 w-4 lg:block" />
              </div>
            ) : null}
          </motion.li>
        ))}
      </ol>

      <div className="mt-6">
        <h3 className="text-sm font-semibold text-content">Business output</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {architecture.output.map((item) => (
            <li
              key={item}
              className="rounded-md border border-stroke px-2.5 py-1 text-xs text-content-soft transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent/40"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
