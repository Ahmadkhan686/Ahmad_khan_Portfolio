import Link from "next/link";
import { footerNavItems } from "@/data/navigation";
import { footerContent, siteConfig } from "@/data/profile";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stroke bg-panel">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-base font-semibold text-content">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-content-soft">{siteConfig.title}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-content-subtle">
            {footerContent.summary}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {footerNavItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="text-content-soft underline-offset-4 hover:text-content hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:justify-self-end">
          <SocialLinks />
        </div>
      </div>
      <div className="border-t border-stroke">
        <p className="mx-auto w-full max-w-7xl px-4 py-4 text-xs text-content-subtle sm:px-6 lg:px-8">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
