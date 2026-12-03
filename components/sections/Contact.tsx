import { Mail, MapPin, Phone } from "lucide-react";
import { contactContent } from "@/data/contact";
import { siteConfig } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ContactForm } from "@/components/sections/ContactForm";

const details = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
    icon: Phone,
  },
  {
    label: "Location",
    value: siteConfig.location,
    href: undefined,
    icon: MapPin,
  },
];

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-heading">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-heading"
            eyebrow={contactContent.eyebrow}
            title={contactContent.title}
            compact
          />
          <div className="space-y-4 text-base leading-relaxed text-content-soft">
            {contactContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-8 space-y-4">
            {details.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <Icon className="mt-0.5 h-4 w-4 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.14em] text-content-subtle">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-content">{item.value}</span>
                  </span>
                </>
              );

              return (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} className="flex gap-3 text-sm hover:text-accent">
                      {content}
                    </a>
                  ) : (
                    <div className="flex gap-3 text-sm">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={`mailto:${siteConfig.email}`} className="w-full sm:w-auto">
              Contact Me
            </ButtonLink>
            <ResumeDownloadButton
              variant="secondary"
              className="w-full max-w-none sm:max-w-[12.25rem]"
            />
          </div>
          <SocialLinks className="mt-6" />
        </div>

        <div className="lg:col-span-7">
          <p className="mb-4 text-sm leading-relaxed text-content-soft">
            {contactContent.formNote}
          </p>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
