"use client";

import { motion, useReducedMotion } from "motion/react";

/** Soft depth accents behind hero media — decorative only. */
export function FloatingOrbs() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-8 top-10 h-28 w-28 rounded-full bg-accent/15 blur-2xl" />
        <div className="absolute -right-6 bottom-8 h-36 w-36 rounded-full bg-accent/10 blur-3xl" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
      <motion.div
        className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-accent/20 blur-2xl"
        animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-8 bottom-4 h-40 w-40 rounded-full bg-accent/12 blur-3xl"
        animate={{ y: [0, 16, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
      <motion.div
        className="absolute left-1/3 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full border border-accent/25 bg-surface/40 backdrop-blur-sm"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: [0, 18, 0], rotateX: [0, -10, 0], y: [0, -8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute right-6 top-16 h-2 w-2 rounded-full bg-accent"
        animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute bottom-20 left-4 h-1.5 w-1.5 rounded-full bg-success"
        animate={{ y: [0, 14, 0], opacity: [0.3, 0.9, 0.3] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
      />
      <motion.div
        className="absolute -right-2 top-1/3 h-16 w-16 rounded-lg border border-accent/20"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotate: [8, -6, 8], y: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
