"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { siteConfig } from "@/data/profile";
import { useTheme } from "@/components/ThemeProvider";
import { IconButton, IconButtonLink } from "@/components/ui/IconButton";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";

export function Header() {
  const pathname = usePathname();
  const { toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const open = menuPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    if (main) main.inert = true;
    if (footer instanceof HTMLElement) footer.inert = true;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuPath(null);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    return () => {
      if (main) main.inert = false;
      if (footer instanceof HTMLElement) footer.inert = false;
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function isActive(id: string) {
    if (id === "projects" && pathname.startsWith("/projects")) return true;
    if (pathname !== "/") return false;
    return activeSection === id;
  }

  function closeMenu() {
    setMenuPath(null);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open
          ? "border-stroke bg-canvas/95 backdrop-blur-md"
          : "border-transparent bg-canvas/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/#home"
          onClick={closeMenu}
          className="shrink-0 text-sm font-semibold tracking-tight text-content sm:text-base"
        >
          {siteConfig.name}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive(item.id) ? "true" : undefined}
              className={`text-sm transition-colors ${
                isActive(item.id)
                  ? "text-content"
                  : "text-content-soft hover:text-content"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ResumeDownloadButton
            variant="primary"
            className="hidden h-10 lg:inline-flex"
          />

          <IconButtonLink
            href={siteConfig.resumeUrl}
            label="Download resume"
            download={siteConfig.resumeDownloadName}
            size="sm"
            className="lg:hidden"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
          </IconButtonLink>

          <IconButton
            label="Toggle color theme"
            size="sm"
            onClick={toggleTheme}
          >
            <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
            <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
          </IconButton>

          <IconButton
            label={open ? "Close menu" : "Open menu"}
            size="sm"
            className="lg:hidden"
            buttonRef={toggleRef}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setMenuPath((current) => (current === pathname ? null : pathname))}
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </IconButton>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 top-16 z-40 lg:hidden" ref={menuRef}>
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={closeMenu}
          />
          <nav
            id={menuId}
            aria-label="Mobile"
            className="relative border-b border-stroke bg-canvas px-4 py-4"
          >
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive(item.id) ? "true" : undefined}
                    className="block rounded-lg px-3 py-3 text-base text-content hover:bg-surface"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <ResumeDownloadButton
              variant="primary"
              className="mt-3 w-full"
              onClick={closeMenu}
            />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
