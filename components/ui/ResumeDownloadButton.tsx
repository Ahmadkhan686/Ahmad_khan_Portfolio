"use client";

import { Download } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteConfig } from "@/data/profile";
import { cx } from "@/lib/cx";

type ResumeDownloadButtonProps = {
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
};

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-hover border border-transparent hover:shadow-[0_12px_28px_-12px_rgba(37,99,235,0.65)]",
  secondary:
    "border border-stroke bg-transparent text-content hover:bg-surface hover:shadow-[0_10px_24px_-16px_rgba(15,23,42,0.45)]",
} as const;

/**
 * Resume CTA with a stable hit-box. Text fades/collapses on hover while
 * the button width stays fixed so the cursor never loses hover (no flicker).
 */
export function ResumeDownloadButton({
  variant = "secondary",
  className,
  onClick,
}: ResumeDownloadButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={siteConfig.resumeUrl}
      download={siteConfig.resumeDownloadName}
      aria-label="Download resume"
      title="Download resume"
      onClick={onClick}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={cx(
        "group relative inline-flex h-11 w-full max-w-[12.25rem] shrink-0 items-center justify-center overflow-hidden rounded-lg text-sm font-medium no-underline transition-[background-color,border-color,box-shadow,color,transform] duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-[12.25rem]",
        variants[variant],
        className
      )}
    >
      <span className="flex items-center justify-center">
        <Download
          className={cx(
            "h-4 w-4 shrink-0 transition-transform duration-300 ease-out",
            reduceMotion
              ? ""
              : "group-hover:scale-110 group-hover:-rotate-6"
          )}
          aria-hidden="true"
        />
        <span
          className={cx(
            "overflow-hidden whitespace-nowrap transition-[max-width,opacity,margin,transform] duration-300 ease-out",
            reduceMotion
              ? "ml-2 max-w-[9.5rem] opacity-100"
              : "ml-2 max-w-[9.5rem] opacity-100 group-hover:ml-0 group-hover:max-w-0 group-hover:translate-x-1 group-hover:opacity-0 group-focus-visible:ml-2 group-focus-visible:max-w-[9.5rem] group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
          )}
        >
          Download Resume
        </span>
      </span>
    </motion.a>
  );
}
