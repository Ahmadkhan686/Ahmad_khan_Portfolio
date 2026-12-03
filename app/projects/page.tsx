import type { Metadata } from "next";
import Link from "next/link";
import { getProjectsByGroup } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { TechnologyList } from "@/components/ui/TechnologyBadge";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Commercial software projects by Ahmad Khan, including full-stack platforms, Shopify applications, recruitment products and business automation.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Ahmad Khan",
    description:
      "Commercial software projects by Ahmad Khan, including full-stack platforms, Shopify applications and business automation.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  const groups = [
    { id: "featured", title: "Featured projects", items: getProjectsByGroup("featured") },
    { id: "additional", title: "More engineering work", items: getProjectsByGroup("additional") },
    { id: "archive", title: "Earlier work", items: getProjectsByGroup("archive") },
  ];

  return (
    <Container className="py-14 md:py-20">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
        Work
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-content sm:text-5xl">
        Projects
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-content-soft">
        Commercial applications and automation tools from professional work at
        Sourcing Square and Digiware Solutions. Case studies describe my
        contribution using verified project information.
      </p>

      <div className="mt-14 space-y-16">
        {groups.map((group) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`}>
            <h2
              id={`${group.id}-heading`}
              className="text-2xl font-semibold tracking-tight text-content"
            >
              {group.title}
            </h2>
            <ul className="mt-6 border-t border-stroke">
              {group.items.map((project) => (
                <li
                  key={project.slug}
                  className="grid gap-4 border-b border-stroke py-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-content">
                      {project.caseStudy ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {project.title}
                        </Link>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-content-subtle">{project.subtitle}</p>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-sm leading-relaxed text-content-soft">
                      {project.shortDescription}
                    </p>
                    <div className="mt-4">
                      <TechnologyList items={project.technologies} />
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-2 text-sm lg:col-span-2 lg:items-end">
                    {project.caseStudy ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-medium text-accent underline-offset-4 hover:underline"
                      >
                        View Case Study
                      </Link>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-content-soft underline-offset-4 hover:text-content hover:underline"
                      >
                        Visit Website
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                    {project.previewUrl ? (
                      <a
                        href={project.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-content-soft underline-offset-4 hover:text-content hover:underline"
                      >
                        View Preview
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
