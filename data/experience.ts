export type ExperienceRole = {
  company: string;
  position: string;
  duration: string;
  overview: string;
  contributions: string[];
  technologies: string[];
  related: { label: string; slug: string }[];
};

export const experienceIntro = {
  eyebrow: "Career journey",
  title: "Professional Experience",
  description:
    "A professional journey focused on building commercial applications, solving complex business challenges and developing reliable software solutions.",
};

export const experience: ExperienceRole[] = [
  {
    company: "Digiware Solutions",
    position: "Senior MERN Stack Developer",
    duration: "May 2025 – Present",
    overview:
      "Developing full-stack business applications, recruitment solutions, community platforms and secure backend systems using modern JavaScript technologies.",
    contributions: [
      "Develop commercial full-stack applications using React.js, Next.js, Node.js and MongoDB.",
      "Contribute to recruitment and advertising platforms supporting job listings, applications, events and search functionality.",
      "Design database schemas and backend APIs for complex application workflows.",
      "Implement authentication and role-based access control.",
      "Integrate third-party APIs and services.",
      "Develop GeniiDeals, a community-driven deals and coupons platform featuring store directories, voting, moderation and sponsored promotions.",
      "Contribute to Agile development and continuous application delivery.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Git",
    ],
    related: [
      { label: "GeniiDeals", slug: "geniideals" },
      { label: "CareerDays", slug: "careerdays" },
    ],
  },
  {
    company: "Sourcing Square",
    position: "MERN Stack Developer",
    duration: "January 2022 – May 2025",
    overview:
      "Developed full-stack business management applications, e-commerce integrations and custom Shopify solutions supporting complex operational workflows.",
    contributions: [
      "Developed commercial applications using MERN stack technologies.",
      "Built a centralized multi-distributor order management platform.",
      "Designed RESTful and GraphQL APIs for complex business workflows.",
      "Integrated Shopify APIs for order synchronization, fulfillment and customer workflows.",
      "Developed a custom Shopify application supporting a Try Before You Buy purchasing model.",
      "Contributed to multi-store product management and migration workflows.",
      "Improved application response time by approximately 30% on the multi-distributor order management platform through caching, efficient database queries and API optimization.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Shopify APIs",
      "REST",
      "GraphQL",
    ],
    related: [
      {
        label: "Multi-Distributor Order Management",
        slug: "multi-distributor-order-management",
      },
      {
        label: "Shopify Product Migration",
        slug: "shopify-product-migration",
      },
      { label: "Try Before You Buy", slug: "try-before-you-buy" },
    ],
  },
];

export const education = {
  credential: "Bachelor of Computer Science",
  institution: "Virtual University of Pakistan",
  duration: "2020 – 2024",
};
