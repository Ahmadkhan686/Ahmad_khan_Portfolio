import Link from "next/link";
import { getAdjacentCaseStudies, type Project } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { TechnologyList } from "@/components/ui/TechnologyBadge";
import { ProjectArchitecture } from "@/components/projects/ProjectArchitecture";
import { ProjectVisual } from "@/components/projects/ProjectVisual";

export function CaseStudy({ project }: { project: Project }) {
  const { previous, next } = getAdjacentCaseStudies(project.slug);
  const facts = [
    { label: "Project type", value: project.projectType },
    { label: "Role", value: project.role },
    { label: "Organization", value: project.organization },
    { label: "Status", value: project.status },
  ].filter((fact) => fact.value);

  return (
    <article className="bg-canvas">
      <Container className="py-12 md:py-16 lg:py-20">
        <p className="text-sm">
          <Link
            href="/projects"
            className="text-content-soft underline-offset-4 hover:text-content hover:underline"
          >
            All projects
          </Link>
        </p>

        <header className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
              {project.category}
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-content sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-content-soft">{project.subtitle}</p>
            <p className="mt-5 leading-relaxed text-content-soft">{project.overview}</p>
            <div className="mt-6">
              <TechnologyList items={project.technologies} />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {project.liveUrl ? (
                <ButtonLink href={project.liveUrl} external>
                  Visit Website
                </ButtonLink>
              ) : null}
              {project.previewUrl ? (
                <ButtonLink href={project.previewUrl} external>
                  View Preview
                </ButtonLink>
              ) : null}
            </div>
          </div>
          <div className="lg:col-span-7">
            <ProjectVisual project={project} priority />
            {project.screenshots[0]?.caption ? (
              <p className="mt-3 text-sm text-content-subtle">
                {project.screenshots[0].caption}
              </p>
            ) : null}
          </div>
        </header>

        {facts.length > 0 ? (
          <dl className="mt-12 grid gap-6 border-y border-stroke py-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-content-subtle">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm font-medium text-content">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-16 max-w-3xl space-y-14">
          <section aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="text-2xl font-semibold tracking-tight text-content">
              Business Problem
            </h2>
            <p className="mt-4 leading-relaxed text-content-soft">{project.businessProblem}</p>
          </section>

          <section aria-labelledby="contributions-heading">
            <h2
              id="contributions-heading"
              className="text-2xl font-semibold tracking-tight text-content"
            >
              My Contributions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-content-subtle">
              These are the areas I worked on. They describe my contribution, not the entire team’s output.
            </p>
            <ul className="mt-5 space-y-2">
              {project.contributions.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-content-soft">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="solution-heading">
            <h2 id="solution-heading" className="text-2xl font-semibold tracking-tight text-content">
              Solution Overview
            </h2>
            <p className="mt-4 leading-relaxed text-content-soft">{project.solution}</p>
          </section>

          {project.features.length > 0 ? (
            <section aria-labelledby="features-heading">
              <h2 id="features-heading" className="text-2xl font-semibold tracking-tight text-content">
                Core Features
              </h2>
              <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature.title} className="border-t border-stroke py-4">
                    <h3 className="font-medium text-content">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-content-soft">
                      {feature.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.challenges && project.challenges.length > 0 ? (
            <section aria-labelledby="challenges-heading">
              <h2
                id="challenges-heading"
                className="text-2xl font-semibold tracking-tight text-content"
              >
                Engineering Challenges
              </h2>
              <ul className="mt-6 space-y-5">
                {project.challenges.map((challenge) => (
                  <li key={challenge.title} className="border-t border-stroke pt-4">
                    <h3 className="font-medium text-content">{challenge.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-content-soft">
                      {challenge.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {project.architecture ? (
          <ProjectArchitecture architecture={project.architecture} />
        ) : null}

        {project.screenshots.length > 1 ? (
          <section aria-labelledby="gallery-heading" className="mt-16">
            <h2 id="gallery-heading" className="text-2xl font-semibold tracking-tight text-content">
              Project Screenshots
            </h2>
            <ul className="mt-6 grid gap-6">
              {project.screenshots.slice(1).map((shot) => (
                <li key={shot.src}>
                  <figure>
                    <ProjectVisual project={{ ...project, screenshots: [shot] }} />
                    <figcaption className="mt-2 text-sm text-content-subtle">
                      {shot.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.results.length > 0 ? (
          <section aria-labelledby="results-heading" className="mt-16 max-w-3xl">
            <h2 id="results-heading" className="text-2xl font-semibold tracking-tight text-content">
              Results & Business Impact
            </h2>
            <ul className="mt-5 space-y-3">
              {project.results.map((result) => (
                <li key={result} className="leading-relaxed text-content-soft">
                  {result}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <nav aria-label="Project" className="mt-16 grid gap-4 border-t border-stroke pt-8 sm:grid-cols-3">
          <div>
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="block text-sm text-content-soft underline-offset-4 hover:text-content hover:underline"
              >
                <span className="block text-xs uppercase tracking-[0.14em] text-content-subtle">
                  Previous
                </span>
                <span className="mt-1 block font-medium text-content">{previous.title}</span>
              </Link>
            ) : null}
          </div>
          <div className="sm:text-center">
            <Link
              href="/projects"
              className="text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Back to all projects
            </Link>
          </div>
          <div className="sm:text-right">
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="block text-sm text-content-soft underline-offset-4 hover:text-content hover:underline"
              >
                <span className="block text-xs uppercase tracking-[0.14em] text-content-subtle">
                  Next
                </span>
                <span className="mt-1 block font-medium text-content">{next.title}</span>
              </Link>
            ) : null}
          </div>
        </nav>

        <aside className="mt-16 border-t border-stroke pt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-content">
            Interested in discussing similar engineering challenges?
          </h2>
          <p className="mt-3 text-content-soft">Let&apos;s connect.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#contact">Contact Me</ButtonLink>
            <ResumeDownloadButton variant="secondary" />
          </div>
        </aside>
      </Container>
    </article>
  );
}
