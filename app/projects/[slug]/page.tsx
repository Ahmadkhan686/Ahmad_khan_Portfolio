import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCaseStudyBySlug, getCaseStudySlugs } from "@/data/projects";
import { creativeWorkJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) return {};

  const title = project.title;
  const image =
    project.screenshots[0]?.src ?? "/opengraph-image";

  return {
    title,
    description: project.seo.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Ahmad Khan`,
      description: project.seo.description,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: image,
          alt: project.screenshots[0]?.alt ?? `${project.title} project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Ahmad Khan`,
      description: project.seo.description,
      images: [image],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd data={creativeWorkJsonLd(project)} />
      <CaseStudy project={project} />
    </>
  );
}
