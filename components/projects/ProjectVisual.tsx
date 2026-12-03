"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";
import { TiltCard } from "@/components/ui/TiltCard";

export function ProjectVisual({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const shot = project.screenshots[0];
  const reduceMotion = useReducedMotion();

  if (shot) {
    return (
      <TiltCard className="rounded-lg" maxTilt={7} scale={1.015}>
        <motion.figure
          className="overflow-hidden rounded-lg border border-stroke bg-surface shadow-[0_20px_50px_-28px_rgba(15,23,42,0.55)]"
          whileHover={reduceMotion ? undefined : { y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <div className="relative aspect-[16/10]">
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </div>
        </motion.figure>
      </TiltCard>
    );
  }

  return (
    <TiltCard className="rounded-lg" maxTilt={6} glare={false}>
      <div
        role="img"
        aria-label={`${project.title} project visual placeholder. Screenshots pending.`}
        className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-lg border border-stroke bg-surface p-6 sm:p-8"
        style={{ transform: "translateZ(24px)" }}
      >
        <span className="absolute inset-y-0 left-0 w-1 bg-accent" aria-hidden="true" />
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
          {project.category}
        </p>
        <div>
          <p className="text-2xl font-semibold tracking-tight text-content sm:text-3xl">
            {project.title}
          </p>
          <p className="mt-2 max-w-md text-sm text-content-soft">{project.subtitle}</p>
        </div>
        <p className="text-xs text-content-subtle">
          {project.technologies.slice(0, 4).join(" · ")}
        </p>
      </div>
    </TiltCard>
  );
}
