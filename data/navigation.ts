export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "expertise", label: "Expertise", href: "/#expertise" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const footerNavItems: NavItem[] = navItems.filter(
  (item) => item.id !== "home"
);
