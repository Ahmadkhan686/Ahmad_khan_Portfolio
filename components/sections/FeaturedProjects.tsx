import Link from "next/link";
import { projectsIntro } from "@/data/projects";
import type { Project } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyList } from "@/components/ui/TechnologyBadge";
import { ProjectVisual } from "@/components/projects/ProjectVisual";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" labelledBy="projects-heading">
      <Reveal>
        <SectionHeading
          id="projects-heading"
          eyebrow={projectsIntro.eyebrow}
          title={projectsIntro.title}
          description={projectsIntro.description}
        />
      </Reveal>

      <div className="space-y-16 lg:space-y-24">
        {projects.map((project, index) => {
          const reversed = index % 2 === 1;
          return (
            <Reveal key={project.slug} as="article" delay={index * 0.05}>
              <div className="grid items-center gap-8 border-t border-stroke pt-10 lg:grid-cols-12 lg:gap-12">
                <div className={reversed ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
                  <ProjectVisual project={project} priority={index === 0} />
                </div>
                <div className={reversed ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-content sm:text-3xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-content-soft">{project.subtitle}</p>
                  <p className="mt-4 leading-relaxed text-content-soft">
                    {project.shortDescription}
                  </p>
                  {project.highlight ? (
                    <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed text-content">
                      {project.highlight}
                    </p>
                  ) : null}
                  <div className="mt-5">
                    <TechnologyList items={project.technologies} />
                  </div>
                  <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <ButtonLink
                      href={`/projects/${project.slug}`}
                      className="w-full sm:w-auto"
                    >
                      View Case Study
                    </ButtonLink>
                    {project.liveUrl ? (
                      <ButtonLink
                        href={project.liveUrl}
                        variant="secondary"
                        external
                        className="w-full sm:w-auto"
                      >
                        Visit Website
                      </ButtonLink>
                    ) : null}
                    {project.previewUrl ? (
                      <ButtonLink
                        href={project.previewUrl}
                        variant="secondary"
                        external
                        className="w-full sm:w-auto"
                      >
                        View Preview
                      </ButtonLink>
                    ) : null}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
