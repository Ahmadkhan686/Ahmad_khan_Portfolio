"use client";

import { motion, useReducedMotion } from "motion/react";
import { cx } from "@/lib/cx";

const surface =
  "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-stroke text-content-soft transition-[color,background-color,border-color,box-shadow] duration-300 hover:border-accent hover:bg-surface hover:text-content hover:shadow-[0_10px_24px_-16px_rgba(15,23,42,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type IconButtonLinkProps = {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
  download?: string;
  className?: string;
  size?: "sm" | "md";
};

export function IconButtonLink({
  href,
  label,
  children,
  external = false,
  download,
  className,
  size = "md",
}: IconButtonLinkProps) {
  const reduceMotion = useReducedMotion();
  const sizeClass = size === "sm" ? "h-10 w-10" : "h-11 w-11";

  return (
    <motion.a
      href={href}
      aria-label={label}
      download={download}
      className={cx(surface, sizeClass, "group", className)}
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.05 }}
      whileTap={reduceMotion ? undefined : { scale: 0.95 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="inline-flex transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]">
        {children}
      </span>
    </motion.a>
  );
}

type IconButtonProps = {
  label: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md";
  type?: "button" | "submit";
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
  buttonRef?: React.Ref<HTMLButtonElement>;
};

export function IconButton({
  label,
  children,
  onClick,
  className,
  size = "md",
  type = "button",
  buttonRef,
  ...aria
}: IconButtonProps) {
  const reduceMotion = useReducedMotion();
  const sizeClass = size === "sm" ? "h-10 w-10" : "h-11 w-11";

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      aria-label={label}
      className={cx(surface, sizeClass, "group text-content", className)}
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.05 }}
      whileTap={reduceMotion ? undefined : { scale: 0.95, rotate: -6 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      {...aria}
    >
      <span className="inline-flex transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]">
        {children}
      </span>
    </motion.button>
  );
}
