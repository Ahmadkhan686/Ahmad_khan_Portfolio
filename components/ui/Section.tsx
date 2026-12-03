import { cx } from "@/lib/cx";
import { Container } from "@/components/ui/Container";

export function Section({
  id,
  labelledBy,
  children,
  tone = "default",
  spacing = "default",
}: {
  id?: string;
  labelledBy?: string;
  children: React.ReactNode;
  tone?: "default" | "muted";
  spacing?: "default" | "tight-top";
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        "scroll-mt-24",
        spacing === "tight-top"
          ? "pb-16 pt-4 md:pb-20 lg:pb-28"
          : "py-16 md:py-20 lg:py-28",
        tone === "muted" ? "bg-panel" : "bg-canvas"
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
