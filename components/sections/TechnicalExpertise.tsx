"use client";

import {
  Database,
  GitBranch,
  Monitor,
  Server,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { skillGroups, skillsIntro, type SkillGroup } from "@/data/skills";
import { easeOut, fadeUp } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<SkillGroup["icon"], typeof Monitor> = {
  monitor: Monitor,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  shopping: ShoppingBag,
  workflow: GitBranch,
};

export function TechnicalExpertise() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="expertise" labelledBy="expertise-heading">
      <Reveal>
        <SectionHeading
          id="expertise-heading"
          eyebrow={skillsIntro.eyebrow}
          title={skillsIntro.title}
          description={skillsIntro.description}
        />
      </Reveal>
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon];
          return (
            <motion.div
              key={group.title}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              transition={{ duration: 0.45, ease: easeOut, delay: index * 0.05 }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="rounded-lg border border-transparent p-1 transition-colors hover:border-stroke hover:bg-surface/40"
            >
              <h3 className="flex items-center gap-2 text-lg font-semibold text-content">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-stroke bg-canvas text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {group.title}
              </h3>
              <ul className="mt-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-stroke py-2.5 text-sm text-content-soft transition-colors hover:text-content"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
