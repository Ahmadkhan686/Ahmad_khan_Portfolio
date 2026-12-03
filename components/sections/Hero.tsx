"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { heroContent, siteConfig } from "@/data/profile";
import { formatYearsOfExperience } from "@/lib/years";
import { easeOut, fadeUp, staggerContainer } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FloatingChips } from "@/components/ui/FloatingChips";
import { FloatingOrbs } from "@/components/ui/FloatingOrbs";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { TiltCard } from "@/components/ui/TiltCard";

export function Hero() {
  const years = formatYearsOfExperience();
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden bg-canvas">
      <MovingBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_55%)]"
      />
      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <motion.div
          className="lg:col-span-7"
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: easeOut }}
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/80 px-3 py-1 text-xs font-medium text-content-soft backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            {siteConfig.availability}
          </motion.p>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: easeOut }}
            className="mt-6 text-lg text-content-soft"
          >
            {heroContent.greeting}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mt-2 max-w-xl text-balance text-4xl font-semibold tracking-tight text-content sm:text-5xl lg:text-6xl"
          >
            {heroContent.headline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mt-4 max-w-xl text-pretty text-xl text-content sm:text-2xl"
          >
            {heroContent.supporting}
          </motion.p>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-content-soft sm:text-lg"
          >
            <p>
              {`I'm a Full-Stack Software Engineer with ${years} years of professional experience building commercial web applications, robust backend systems, e-commerce integrations and business automation solutions using React.js, Next.js and Node.js.`}
            </p>
            <p>{heroContent.focus}</p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <ButtonLink href="/#projects" className="w-full sm:w-auto">
              Explore My Work
            </ButtonLink>
            <ResumeDownloadButton
              variant="secondary"
              className="w-full max-w-none sm:max-w-[12.25rem]"
            />
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.55, ease: easeOut }}>
            <SocialLinks className="mt-8" />
          </motion.div>

          <motion.ul
            variants={fadeUp}
            transition={{ duration: 0.55, ease: easeOut }}
            className="mt-8 flex flex-wrap gap-2"
            aria-label="Primary technologies"
          >
            {heroContent.technologies.map((tech, index) => (
              <motion.li
                key={tech}
                className="rounded-md border border-stroke bg-surface/70 px-2.5 py-1 text-xs text-content-soft backdrop-blur-sm"
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -4, 0] }
                }
                transition={{
                  duration: 3.2 + index * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.25,
                }}
                whileHover={reduceMotion ? undefined : { y: -6, scale: 1.04 }}
              >
                {tech}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            aria-hidden="true"
            variants={fadeUp}
            className="mt-8 h-px w-28 origin-left bg-gradient-to-r from-accent via-accent/50 to-transparent animate-pulse-line"
          />
        </motion.div>

        <motion.div
          className="relative lg:col-span-5"
          initial={reduceMotion ? false : { opacity: 0, y: 24, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.15 }}
          style={{ perspective: 1000 }}
        >
          <FloatingOrbs />
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <FloatingChips />
            <TiltCard className="rounded-lg" maxTilt={10} scale={1.02}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-stroke bg-surface shadow-[0_25px_60px_-30px_rgba(37,99,235,0.45)]">
                <Image
                  src={siteConfig.profileImage}
                  alt="Ahmad Khan, Senior Full-Stack Software Engineer, in a dark suit and light blue shirt."
                  fill
                  priority
                  sizes="(max-width: 1024px) 70vw, 420px"
                  className="object-cover object-[center_18%] scale-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/35 via-transparent to-transparent"
                />
              </div>
            </TiltCard>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
