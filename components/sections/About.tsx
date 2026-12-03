import { aboutContent } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <Reveal>
        <SectionHeading
          id="about-heading"
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.title}
        />
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-content-soft sm:text-lg">
          {aboutContent.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h3 className="mb-2 mt-16 text-xl font-semibold text-content sm:text-2xl">
          {aboutContent.bringsTitle}
        </h3>
      </Reveal>
      <ol className="mt-6 border-t border-stroke">
        {aboutContent.brings.map((item, index) => (
          <Reveal key={item.title} as="li" delay={index * 0.06}>
            <div className="grid gap-2 border-b border-stroke py-6 sm:grid-cols-12 sm:gap-6">
              <span className="text-sm font-medium text-accent sm:col-span-2">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4 className="font-semibold text-content sm:col-span-4">{item.title}</h4>
              <p className="text-sm leading-relaxed text-content-soft sm:col-span-6 sm:text-base">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
