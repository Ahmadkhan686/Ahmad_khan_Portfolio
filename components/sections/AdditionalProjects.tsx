import Link from "next/link";
import { additionalProjectsIntro } from "@/data/projects";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function AdditionalProjects({
  projects,
  archive,
}: {
  projects: Project[];
  archive: Project[];
}) {
  return (
    <Section labelledBy="additional-projects-heading" tone="muted" spacing="tight-top">
      <Reveal>
        <h2
          id="additional-projects-heading"
          className="text-2xl font-semibold tracking-tight text-content sm:text-3xl"
        >
          {additionalProjectsIntro.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-content-soft sm:text-lg">
          {additionalProjectsIntro.description}
        </p>
      </Reveal>

      <ul className="mt-10 border-t border-stroke">
        {projects.map((project, index) => (
          <Reveal key={project.slug} as="li" delay={index * 0.05}>
            <div className="grid gap-4 border-b border-stroke py-8 transition-colors duration-300 hover:bg-canvas/40 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-content">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-content-subtle">{project.subtitle}</p>
              </div>
              <p className="text-sm leading-relaxed text-content-soft lg:col-span-6">
                {project.shortDescription}
              </p>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  View Case Study
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>

      {archive.length > 0 ? (
        <div id="archive" className="mt-14 scroll-mt-24">
          <h3 className="text-lg font-semibold text-content">Earlier work</h3>
          <ul className="mt-4 border-t border-stroke">
            {archive.map((project) => (
              <li key={project.slug} className="border-b border-stroke py-6">
                <p className="font-medium text-content">{project.title}</p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-content-soft">
                  {project.shortDescription}
                </p>
                <p className="mt-2 text-xs text-content-subtle">
                  {project.technologies.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-8">
        <Link
          href="/projects"
          className="text-sm font-medium text-accent underline-offset-4 hover:underline"
        >
          View all projects
        </Link>
      </p>
    </Section>
  );
}
