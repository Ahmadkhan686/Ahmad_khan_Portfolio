export type SkillGroup = {
  title: string;
  icon: "monitor" | "server" | "database" | "shield" | "shopping" | "workflow";
  items: string[];
};

export const skillsIntro = {
  eyebrow: "Technical expertise",
  title: "Technologies & Engineering Expertise",
  description:
    "A practical technology stack focused on building reliable applications, maintainable backend systems and complex business solutions.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Engineering",
    icon: "monitor",
    items: [
      "React.js",
      "Next.js",
      "JavaScript ES6+",
      "Server-Side Rendering",
    ],
  },
  {
    title: "Backend Engineering",
    icon: "server",
    items: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "GraphQL",
      "Middleware",
      "Business Logic Development",
      "Third-Party API Integration",
    ],
  },
  {
    title: "Database & Performance",
    icon: "database",
    items: [
      "MongoDB",
      "Mongoose",
      "Database Modeling",
      "Query Optimization",
      "Caching",
    ],
  },
  {
    title: "Authentication & Security",
    icon: "shield",
    items: [
      "Authentication",
      "Authorization",
      "Role-Based Access Control",
      "JWT",
    ],
  },
  {
    title: "E-commerce Engineering",
    icon: "shopping",
    items: [
      "Shopify APIs",
      "Custom Shopify Applications",
      "Shopify REST & GraphQL",
      "Order Synchronization",
      "Product Management",
      "Multi-store Integrations",
      "WooCommerce",
    ],
  },
  {
    title: "Development & Deployment",
    icon: "workflow",
    items: ["Git", "Postman", "Agile Development", "Vercel"],
  },
];
