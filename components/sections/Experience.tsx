import Link from "next/link";
import { education, experience, experienceIntro } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyList } from "@/components/ui/TechnologyBadge";

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading" tone="muted">
      <Reveal>
        <SectionHeading
          id="experience-heading"
          eyebrow={experienceIntro.eyebrow}
          title={experienceIntro.title}
          description={experienceIntro.description}
        />
      </Reveal>

      <ol className="space-y-14">
        {experience.map((role, index) => (
          <Reveal key={role.company} as="li" delay={index * 0.06}>
            <div className="grid gap-6 border-t border-stroke pt-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-sm text-content-subtle">{role.duration}</p>
                <h3 className="mt-2 text-xl font-semibold text-content">{role.position}</h3>
                <p className="mt-1 text-accent">{role.company}</p>
              </div>
              <div className="lg:col-span-8">
                <p className="leading-relaxed text-content-soft">{role.overview}</p>
                <ul className="mt-5 space-y-2">
                  {role.contributions.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-content-soft">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {role.related.length > 0 ? (
                  <p className="mt-5 text-sm text-content-soft">
                    Related work:{" "}
                    {role.related.map((project, relatedIndex) => (
                      <span key={project.slug}>
                        {relatedIndex > 0 ? ", " : null}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-accent underline underline-offset-4"
                        >
                          {project.label}
                        </Link>
                      </span>
                    ))}
                  </p>
                ) : null}
                <div className="mt-5">
                  <TechnologyList items={role.technologies} />
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal delay={0.1}>
        <div className="mt-14 grid gap-2 border-t border-stroke pt-8 sm:grid-cols-12">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent sm:col-span-4">
            Education
          </p>
          <div className="sm:col-span-8">
            <h3 className="text-lg font-semibold text-content">{education.credential}</h3>
            <p className="mt-1 text-content-soft">{education.institution}</p>
            <p className="mt-1 text-sm text-content-subtle">{education.duration}</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
