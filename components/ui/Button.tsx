import Link from "next/link";
import { cx } from "@/lib/cx";

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-hover border border-transparent hover:shadow-[0_12px_28px_-12px_rgba(37,99,235,0.65)]",
  secondary:
    "border border-stroke bg-transparent text-content hover:bg-surface hover:shadow-[0_10px_24px_-16px_rgba(15,23,42,0.45)]",
} as const;

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium no-underline transition-[color,background-color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110 hover:[&_svg]:-rotate-6";

function classes(variant: keyof typeof variants, className?: string) {
  return cx(base, variants[variant], className);
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  download,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  external?: boolean;
  download?: string;
}) {
  const classNames = classes(variant, className);
  const isHash = href.startsWith("#") || href.startsWith("/#");
  const isSpecial =
    href.startsWith("mailto:") || href.startsWith("tel:") || Boolean(download);

  if (external) {
    return (
      <a
        href={href}
        className={classNames}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  if (isHash || isSpecial) {
    return (
      <a href={href} className={classNames} download={download}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  type = "button",
  disabled = false,
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      className={cx(classes(variant, className), "disabled:cursor-not-allowed disabled:opacity-60")}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
