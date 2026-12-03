import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-content">
        This page is not available
      </h1>
      <p className="mt-4 max-w-xl text-content-soft">
        The link may be out of date. You can return to the homepage or browse the project case studies.
      </p>
      <div className="mt-8 flex gap-6 text-sm">
        <Link href="/" className="font-medium text-accent underline-offset-4 hover:underline">
          Home
        </Link>
        <Link
          href="/projects"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Projects
        </Link>
      </div>
    </Container>
  );
}
