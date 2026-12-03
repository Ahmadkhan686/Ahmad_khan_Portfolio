"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { formatYearsOfExperience } from "@/lib/years";
import { easeOut, fadeUp } from "@/lib/motion";
import { Container } from "@/components/ui/Container";

export function ProfessionalHighlights() {
  const years = formatYearsOfExperience();
  const reduceMotion = useReducedMotion();

  const items = [
    {
      value: `${years} Years`,
      label: "Professional Software Development Experience",
      detail: "Professional work since January 2022.",
    },
    {
      value: "~30%",
      label: "Response-Time Improvement",
      detail:
        "Reported on the multi-distributor order management platform through caching and query optimization. This figure is specific to that project.",
    },
    {
      value: "2 Companies",
      label: "Professional Career Experience",
      detail: "Sourcing Square and Digiware Solutions.",
    },
    {
      value: "Full-Stack Engineering",
      label: "Commercial Web Applications & Business Platforms",
    },
  ];

  return (
    <section
      aria-labelledby="highlights-heading"
      className="border-y border-stroke bg-panel"
    >
      <Container className="py-12 md:py-16">
        <h2 id="highlights-heading" className="sr-only">
          Professional highlights
        </h2>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {items.map((item, index) => (
            <motion.li
              key={item.value}
              className={`lg:px-6 ${
                index === 0 ? "lg:pl-0" : "lg:border-l lg:border-stroke"
              } ${index === items.length - 1 ? "lg:pr-0" : ""}`}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: easeOut, delay: index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
            >
              <p className="text-balance text-2xl font-semibold tracking-tight text-content sm:text-[1.7rem]">
                {item.value}
              </p>
              <p className="mt-3 text-sm font-medium text-content">{item.label}</p>
              {item.detail ? (
                <p className="mt-2 text-sm leading-relaxed text-content-soft">
                  {item.detail}
                </p>
              ) : null}
            </motion.li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-content-subtle">
          The response-time figure belongs to the{" "}
          <Link
            href="/projects/multi-distributor-order-management"
            className="text-accent underline underline-offset-4"
          >
            multi-distributor order management platform
          </Link>
          . It is not presented as an improvement across every application.
        </p>
      </Container>
    </section>
  );
}
