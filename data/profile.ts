const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const siteConfig = {
  name: "Ahmad Khan",
  title: "Senior Full-Stack Software Engineer",
  url: configuredSiteUrl || "https://ahmadkhan-portfolio.vercel.app",
  description:
    "Ahmad Khan is a Senior Full-Stack Software Engineer specializing in React.js, Next.js, Node.js, MERN stack development, backend APIs and e-commerce integrations.",
  email: "ahmadkhandev44@gmail.com",
  phone: "+92 307 8985469",
  phoneHref: "tel:+923078985469",
  location: "Lahore, Pakistan",
  availability: "Open to Full-Time & Remote Opportunities",
  github: "https://github.com/Ahmadkhan686",
  linkedin: "https://www.linkedin.com/in/ahmad-khan-34b042397/",
  resumeUrl: "/resume.pdf",
  /**
   * The file in /public is the existing resume. Do not present it under a new
   * senior-title filename until an updated PDF is added.
   */
  resumeDownloadName: "Ahmad_Khan_Resume.pdf",
  profileImage: "/profile.png",
  /** January 2022. Month index is 0-based for Date#getMonth. */
  careerStartYear: 2022,
  careerStartMonthIndex: 0,
  keywords: [
    "Ahmad Khan",
    "Senior Full-Stack Software Engineer",
    "Senior Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React.js Developer",
    "Node.js Developer",
    "Backend Software Engineer",
    "Shopify Application Developer",
    "Full-Stack Developer Lahore",
  ],
} as const;

export const heroContent = {
  greeting: "Hi, I'm Ahmad Khan.",
  headline: "Senior Full-Stack Software Engineer",
  supporting: "Building scalable applications that solve real business challenges.",
  focus:
    "I focus on developing secure, maintainable and scalable software that delivers meaningful business value.",
  technologies: ["React.js", "Next.js", "Node.js", "MongoDB"],
};

export const aboutContent = {
  eyebrow: "About me",
  title: "Building Software That Solves Real Business Problems",
  paragraphs: [
    "I'm a Full-Stack Software Engineer with over four years of professional experience designing and developing web applications, commercial business platforms and e-commerce solutions.",
    "My expertise spans the complete development lifecycle, from understanding business requirements and designing database structures to developing secure APIs, building responsive interfaces and integrating third-party services.",
    "Throughout my professional career at Sourcing Square and Digiware Solutions, I have contributed to multi-distributor management systems, recruitment platforms, custom Shopify applications and community-driven products.",
    "I focus on building maintainable, secure and scalable software that simplifies complex business workflows and delivers meaningful value.",
    "My professional interests include backend engineering, software architecture, API integrations, application performance and business process automation.",
  ],
  bringsTitle: "What I Bring to a Development Team",
  brings: [
    {
      title: "End-to-End Development",
      description:
        "Building complete applications from database and backend services to responsive user interfaces.",
    },
    {
      title: "Business-Oriented Engineering",
      description:
        "Translating complex business requirements into practical software solutions.",
    },
    {
      title: "Backend & API Expertise",
      description:
        "Developing maintainable APIs, authentication systems and third-party integrations.",
    },
    {
      title: "Performance & Maintainability",
      description:
        "Improving application efficiency through optimized queries, caching and structured application architecture.",
    },
  ],
};

export const footerContent = {
  summary: "Building maintainable software solutions for real business challenges.",
};
