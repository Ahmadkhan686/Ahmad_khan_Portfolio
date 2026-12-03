"use client";

import { motion, useReducedMotion } from "motion/react";

/** Soft drifting grid + dots for atmosphere. Decorative only. */
export function MovingBackground({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--border)_70%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_70%,transparent)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

      {!reduceMotion ? (
        <>
          <motion.div
            className="absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-accent/8 blur-3xl"
            animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          {[
            { top: "18%", left: "12%", size: 6, delay: 0 },
            { top: "32%", left: "78%", size: 4, delay: 0.8 },
            { top: "68%", left: "22%", size: 5, delay: 1.4 },
            { top: "74%", left: "86%", size: 3, delay: 0.4 },
            { top: "48%", left: "62%", size: 4, delay: 1.1 },
          ].map((dot, index) => (
            <motion.span
              key={index}
              className="absolute rounded-full bg-accent/50"
              style={{
                top: dot.top,
                left: dot.left,
                width: dot.size,
                height: dot.size,
              }}
              animate={{ y: [0, -18, 0], opacity: [0.35, 0.9, 0.35] }}
              transition={{
                duration: 5 + index,
                repeat: Infinity,
                ease: "easeInOut",
                delay: dot.delay,
              }}
            />
          ))}
        </>
      ) : null}
    </div>
  );
}
