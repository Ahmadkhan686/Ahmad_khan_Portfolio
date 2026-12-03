export type Capability = {
  title: string;
  description: string;
  icon: "layers" | "network" | "building" | "shield" | "gauge" | "workflow";
};

export const capabilitiesIntro = {
  eyebrow: "Engineering capabilities",
  title: "What I Can Build",
  description:
    "Engineering solutions that simplify complex business workflows, improve application reliability and support maintainable digital products.",
};

export const capabilities: Capability[] = [
  {
    title: "Scalable Full-Stack Applications",
    description:
      "Developing complete web applications with responsive frontend interfaces, structured backend services and maintainable database models.",
    icon: "layers",
  },
  {
    title: "API Architecture & Integration",
    description:
      "Developing RESTful and GraphQL APIs that support complex business workflows and third-party service integrations.",
    icon: "network",
  },
  {
    title: "Business Management Systems",
    description:
      "Building centralized platforms for managing multiple stores, users, orders and operational processes.",
    icon: "building",
  },
  {
    title: "Secure Application Development",
    description:
      "Implementing authentication, authorization and role-based access control to protect business workflows and application data.",
    icon: "shield",
  },
  {
    title: "Performance Optimization",
    description:
      "Improving application responsiveness through efficient database queries, caching and optimized backend logic.",
    icon: "gauge",
  },
  {
    title: "Business Process Automation",
    description:
      "Developing automation solutions that simplify product migration, order synchronization and repetitive operational workflows.",
    icon: "workflow",
  },
];
