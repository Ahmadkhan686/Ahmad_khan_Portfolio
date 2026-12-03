import { siteConfig } from "@/data/profile";
import type { Project } from "@/data/projects";
import { formatYearsOfExperience } from "@/lib/years";

const personId = `${siteConfig.url}#person`;

export function siteGraphJsonLd() {
  const years = formatYearsOfExperience();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.profileImage}`,
        jobTitle: [
          "Senior Full-Stack Software Engineer",
          "Senior MERN Stack Developer",
        ],
        email: `mailto:${siteConfig.email}`,
        telephone: "+923078985469",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressCountry: "PK",
        },
        worksFor: {
          "@type": "Organization",
          name: "Digiware Solutions",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Virtual University of Pakistan",
        },
        sameAs: [siteConfig.linkedin, siteConfig.github],
        knowsAbout: [
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "MERN stack",
          "RESTful APIs",
          "GraphQL",
          "Shopify application development",
          "E-commerce integrations",
        ],
        description: `Full-Stack Software Engineer with ${years} years of professional experience building commercial web applications, backend systems and e-commerce integrations.`,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };
}

export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteConfig.url}#profile`,
    url: siteConfig.url,
    name: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    mainEntity: { "@id": personId },
    isPartOf: { "@id": `${siteConfig.url}#website` },
  };
}

export function creativeWorkJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.subtitle,
    description: project.overview,
    url: `${siteConfig.url}/projects/${project.slug}`,
    inLanguage: "en",
    creator: { "@id": personId },
    keywords: project.technologies.join(", "),
    ...(() => {
      const links = [project.liveUrl, project.previewUrl].filter(
        (value): value is string => Boolean(value)
      );
      return links.length > 0 ? { sameAs: links.length === 1 ? links[0] : links } : {};
    })(),
    about: project.businessProblem,
  };
}
