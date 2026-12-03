import { About } from "@/components/sections/About";
import { AdditionalProjects } from "@/components/sections/AdditionalProjects";
import { Contact } from "@/components/sections/Contact";
import { EngineeringCapabilities } from "@/components/sections/EngineeringCapabilities";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { ProfessionalHighlights } from "@/components/sections/ProfessionalHighlights";
import { TechnicalExpertise } from "@/components/sections/TechnicalExpertise";
import { JsonLd } from "@/components/seo/JsonLd";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { getProjectsByGroup } from "@/data/projects";
import { profilePageJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <Hero />
      <TechMarquee />
      <ProfessionalHighlights />
      <About />
      <Experience />
      <FeaturedProjects projects={getProjectsByGroup("featured")} />
      <AdditionalProjects
        projects={getProjectsByGroup("additional")}
        archive={getProjectsByGroup("archive")}
      />
      <TechnicalExpertise />
      <EngineeringCapabilities />
      <Contact />
    </>
  );
}
