"use client";

import {
  Building2,
  Gauge,
  Layers,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  capabilities,
  capabilitiesIntro,
  type Capability,
} from "@/data/capabilities";
import { easeOut, fadeUp } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<Capability["icon"], typeof Layers> = {
  layers: Layers,
  network: Network,
  building: Building2,
  shield: ShieldCheck,
  gauge: Gauge,
  workflow: Workflow,
};

export function EngineeringCapabilities() {
  const reduceMotion = useReducedMotion();

  return (
    <Section labelledBy="capabilities-heading" tone="muted">
      <Reveal>
        <SectionHeading
          id="capabilities-heading"
          eyebrow={capabilitiesIntro.eyebrow}
          title={capabilitiesIntro.title}
          description={capabilitiesIntro.description}
        />
      </Reveal>
      <ul className="grid md:grid-cols-2 md:gap-x-16">
        {capabilities.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <motion.li
              key={item.title}
              className="border-t border-stroke py-6"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.45, ease: easeOut, delay: index * 0.05 }}
              whileHover={
                reduceMotion
                  ? undefined
                  : { x: 4, transition: { type: "spring", stiffness: 300, damping: 24 } }
              }
            >
              <h3 className="flex items-center gap-3 text-lg font-semibold text-content">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stroke bg-canvas text-accent shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-content-soft sm:text-base">
                {item.description}
              </p>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
