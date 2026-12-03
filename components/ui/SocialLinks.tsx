"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/profile";
import { IconButtonLink } from "@/components/ui/IconButton";

const links = [
  { label: "GitHub", href: siteConfig.github, icon: Github, external: true },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: Linkedin, external: true },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    external: false,
  },
];

export function SocialLinks({
  className = "",
}: {
  className?: string;
}) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.label}>
            <IconButtonLink
              href={link.href}
              label={link.label}
              external={link.external}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </IconButtonLink>
          </li>
        );
      })}
    </ul>
  );
}
