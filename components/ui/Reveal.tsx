"use client";

import { motion, useReducedMotion } from "motion/react";
import { easeOut, fadeUp } from "@/lib/motion";
import { cx } from "@/lib/cx";

type RevealTag = "div" | "li" | "article" | "section";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
  y?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  y = 20,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const shared = {
    className,
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2, margin: "0px 0px -40px 0px" as const },
    transition: { duration: 0.55, ease: easeOut, delay },
  };

  switch (as) {
    case "li":
      return <motion.li {...shared}>{children}</motion.li>;
    case "article":
      return <motion.article {...shared}>{children}</motion.article>;
    case "section":
      return <motion.section {...shared}>{children}</motion.section>;
    default:
      return <motion.div {...shared}>{children}</motion.div>;
  }
}

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1, delayChildren: 0.05 },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cx(className)}
      variants={{
        hidden: fadeUp.hidden,
        visible: {
          ...fadeUp.visible,
          transition: { duration: 0.5, ease: easeOut },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
