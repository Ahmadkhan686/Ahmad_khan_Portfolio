export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectChallenge = {
  title: string;
  description: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ArchitectureLayer = {
  title: string;
  items: string[];
};

export type ProjectArchitecture = {
  title: string;
  description: string;
  layers: ArchitectureLayer[];
  output: string[];
};

export type ProjectGroup = "featured" | "additional" | "archive";

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  overview: string;
  businessProblem: string;
  solution: string;
  role?: string;
  projectType: string;
  organization?: string;
  status?: string;
  contributions: string[];
  features: ProjectFeature[];
  challenges?: ProjectChallenge[];
  technologies: string[];
  screenshots: ProjectScreenshot[];
  architecture?: ProjectArchitecture;
  results: string[];
  highlight?: string;
  liveUrl?: string;
  previewUrl?: string;
  repositoryUrl?: string;
  featured: boolean;
  caseStudy: boolean;
  group: ProjectGroup;
  seo: {
    description: string;
  };
};

export const projectsIntro = {
  eyebrow: "Selected work",
  title: "Engineering Solutions for Real Business Challenges",
  description:
    "A selection of commercial applications and technical solutions demonstrating my experience in full-stack development, business management systems, backend engineering and third-party integrations.",
};

export const additionalProjectsIntro = {
  title: "More Engineering Work",
  description:
    "Additional commercial applications and automation solutions demonstrating experience in e-commerce development, business workflows and technical problem-solving.",
};

const projects: Project[] = [
  {
    id: "geniideals",
    slug: "geniideals",
    title: "GeniiDeals",
    subtitle: "Community Commerce & Deal Discovery Platform",
    category: "Community Platform | Full-Stack Development",
    shortDescription:
      "A community-driven deals and coupons platform featuring store directories, community submissions, voting, moderation and business promotion workflows.",
    overview:
      "GeniiDeals is a community-driven platform designed to connect Pakistani shoppers with deals, coupons and promotional offers while allowing businesses to promote their products through dedicated promotional workflows.",
    businessProblem:
      "Create a centralized platform where users can discover, submit and interact with deals and coupons while administrators maintain content quality and businesses manage promotional opportunities.",
    solution:
      "GeniiDeals brings discovery, community submissions, voting, moderation and business promotion into one product. Shoppers can browse stores and categories, the community can contribute and vote on offers, and administrators can review what gets published. Businesses use a promotion workflow instead of managing offers only through scattered social posts.",
    role: "Senior MERN Stack Developer",
    projectType: "Community platform",
    organization: "Digiware Solutions",
    status: "Public website",
    contributions: [
      "Deal and coupon discovery.",
      "Store and category directories.",
      "Community deal submissions.",
      "Community voting.",
      "Content moderation workflows.",
      "Sponsor and business promotion portal.",
      "User interaction workflows.",
      "Full-stack application development, including backend business logic, database modeling, authorization and responsive interfaces.",
    ],
    features: [
      {
        title: "Deal discovery",
        description:
          "Shoppers can find deals, coupons and promotional offers in one place.",
      },
      {
        title: "Store and category directories",
        description:
          "Offers are organized by store and category so people can browse with context.",
      },
      {
        title: "Community submissions",
        description: "Users can submit deals for the community to consider.",
      },
      {
        title: "Voting",
        description: "Community voting helps surface offers people find useful.",
      },
      {
        title: "Moderation",
        description:
          "Administrators can review submissions and keep published content in shape.",
      },
      {
        title: "Business promotions",
        description:
          "A sponsor workflow gives businesses a place to manage promotional opportunities.",
      },
    ],
    technologies: ["Next.js", "MERN Stack", "RESTful APIs"],
    screenshots: [
      {
        src: "/geniideals.jpg",
        alt: "GeniiDeals desktop and mobile interface showing deal discovery, store directories, search and community deal browsing.",
        caption: "Desktop and mobile views of GeniiDeals with deal discovery, stores and community browsing.",
      },
    ],
    results: [
      "The delivered product supports deal discovery, community participation, moderation and business promotion in a single public platform.",
      "No adoption, traffic or revenue figures are stated here because those measurements were not provided.",
    ],
    highlight:
      "Community submissions, voting, moderation and business promotion in one platform.",
    liveUrl: "https://www.geniideals.com/",
    featured: true,
    caseStudy: true,
    group: "featured",
    seo: {
      description:
        "Case study of GeniiDeals, a community deals and coupons platform Ahmad Khan contributed to, with store directories, submissions, voting, moderation and business promotion.",
    },
  },
  {
    id: "multi-distributor-order-management",
    slug: "multi-distributor-order-management",
    title: "Multi-Distributor Order Management System",
    subtitle: "Centralized E-commerce & Business Management Platform",
    category: "Business Management | E-commerce Integration",
    shortDescription:
      "A centralized commerce management platform supporting distributors, multiple stores, order synchronization, reporting and role-based permissions, with approximately 30% improved system response time.",
    overview:
      "A centralized business management platform enabling multiple distributors to manage e-commerce stores, products, orders and operational workflows through a unified dashboard.",
    businessProblem:
      "Businesses operating multiple stores and distributor networks require centralized management of orders, products, permissions and reporting while maintaining reliable synchronization with external e-commerce platforms.",
    solution:
      "The platform gives administrators, distributors and authorized store users one dashboard for stores, products, orders and reporting. Role-based permissions limit what each person can see and change. Commerce data is synchronized with external platforms instead of being maintained separately for every store.",
    role: "MERN Stack Developer",
    projectType: "Business management platform",
    organization: "Sourcing Square",
    status: "Deployed product",
    contributions: [
      "Multi-distributor and multi-store management.",
      "Shopify integration for order synchronization, fulfillment and customer workflows.",
      "WooCommerce support, as described in the existing project documentation for this platform.",
      "Order and product synchronization.",
      "Role-based permissions for administrators, distributors and store users.",
      "Reporting and analytics dashboards.",
      "REST and GraphQL APIs for business workflows.",
      "Database and API performance work, including caching and query optimization.",
    ],
    features: [
      {
        title: "Distributor and store management",
        description:
          "Multiple distributors and their stores can be managed from one system.",
      },
      {
        title: "Order operations",
        description:
          "Orders can be searched, filtered and reviewed with fulfillment status in a shared dashboard.",
      },
      {
        title: "Product management",
        description:
          "Product information can be managed across the stores connected to the platform.",
      },
      {
        title: "Commerce synchronization",
        description:
          "Shopify, and WooCommerce as documented for this product, stay connected to order and product workflows.",
      },
      {
        title: "Permissions",
        description:
          "Role-based access keeps distributors and store users inside the areas they are allowed to manage.",
      },
      {
        title: "Reporting",
        description:
          "Operational reporting gives the business a consolidated view of activity.",
      },
    ],
    challenges: [
      {
        title: "Many distributors and stores",
        description:
          "Orders, products and permissions have to stay clear when more than one distributor and store share the same system.",
      },
      {
        title: "External commerce platforms",
        description:
          "Synchronization with third-party commerce APIs has to stay reliable as orders and products change.",
      },
      {
        title: "Operational workflows",
        description:
          "Fulfillment, product management and reporting follow business rules that are more involved than basic record keeping.",
      },
      {
        title: "Response time",
        description:
          "Dashboard speed depended on caching, more efficient database queries and tighter API behavior.",
      },
      {
        title: "Access control",
        description:
          "Administrators, distributors and authorized store users need different levels of access.",
      },
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "GraphQL",
      "Shopify APIs",
      "WooCommerce",
      "JWT",
    ],
    screenshots: [
      {
        src: "/order_management.jpeg",
        alt: "Multi-Distributor Order Management dashboard showing order search, filters and fulfillment status.",
        caption: "Order management dashboard with search, filters and fulfillment status.",
      },
    ],
    architecture: {
      title: "Conceptual System Overview",
      description:
        "This diagram shows the responsibilities of the platform. It is a conceptual overview, not a verified map of production infrastructure. WooCommerce appears because the existing project documentation describes both Shopify and WooCommerce support.",
      layers: [
        {
          title: "User layer",
          items: ["Administrator", "Distributor", "Authorized store users"],
        },
        {
          title: "Application layer",
          items: ["Next.js application", "Role-based interfaces"],
        },
        {
          title: "Backend layer",
          items: [
            "Node.js API",
            "Authentication",
            "Authorization",
            "Business logic",
            "Integration services",
          ],
        },
        {
          title: "Data and integrations",
          items: ["MongoDB", "Shopify APIs", "WooCommerce APIs"],
        },
      ],
      output: [
        "Unified order management",
        "Product management",
        "Reporting",
        "Analytics",
      ],
    },
    results: [
      "Distributors can manage stores, products, orders and reporting from one permissioned dashboard, with synchronization to external commerce platforms.",
      "Response time on this platform improved by approximately 30% through caching, query optimization and API improvements. The figure is reported from this project and has not been independently re-measured. It does not describe other applications.",
    ],
    highlight:
      "About 30% faster responses on this platform through caching, query optimization and API improvements.",
    previewUrl: "https://distributor.americanhtvsupply.com/",
    featured: true,
    caseStudy: true,
    group: "featured",
    seo: {
      description:
        "Case study of a multi-distributor order management platform built with Next.js and Node.js, including Shopify integration, role-based access and a reported 30% response-time improvement.",
    },
  },
  {
    id: "careerdays",
    slug: "careerdays",
    title: "CareerDays",
    subtitle: "Recruitment & Advertising Platform",
    category: "Recruitment | Business Platform",
    shortDescription:
      "A recruitment and advertising platform supporting job listings, candidate applications, events, advanced search and structured employer workflows.",
    overview:
      "A recruitment and advertising platform designed to connect employers, candidates and professional opportunities through a unified digital experience.",
    businessProblem:
      "Develop a structured platform that simplifies job discovery, employer job posting, candidate applications, event listings and advertising workflows.",
    solution:
      "CareerDays gives employers a way to publish opportunities and gives candidates a way to search and apply. Events and advertising sit beside the job workflow so the product can support more than a simple job board. The interface is responsive, and the content structure is organized for search and ongoing publishing.",
    role: "Senior MERN Stack Developer",
    projectType: "Recruitment platform",
    organization: "Digiware Solutions",
    status: "Public website",
    contributions: [
      "Employer job posting functionality.",
      "Candidate application workflows.",
      "Job search and filtering.",
      "Event management functionality.",
      "Advertising and promotional features.",
      "Responsive frontend development.",
      "Backend API integration.",
      "Structured content management.",
      "Course modules included in the product, as documented in the existing project description.",
    ],
    features: [
      {
        title: "Job listings",
        description:
          "Employers can publish roles and candidates can browse them.",
      },
      {
        title: "Applications",
        description:
          "Candidates can apply without leaving the platform for a separate process.",
      },
      {
        title: "Search and filtering",
        description:
          "Job discovery supports search and filters so listings are easier to narrow down.",
      },
      {
        title: "Events",
        description: "Event listings extend the platform beyond open roles.",
      },
      {
        title: "Advertising",
        description:
          "Promotional placements support the business side of the product.",
      },
      {
        title: "Courses",
        description:
          "Course modules are part of the documented product scope, alongside jobs and events.",
      },
    ],
    technologies: ["Next.js", "REST APIs"],
    screenshots: [
      {
        src: "/careerdays.png",
        alt: "CareerDays landing page with job, event and course search, registration and advertising calls to action.",
        caption: "CareerDays homepage with multi-category search for events, jobs and courses.",
      },
    ],
    results: [
      "The public product supports job posting, candidate applications, search, events and advertising in one recruitment platform.",
      "The existing project description also includes course modules and attention to structured content for search. No traffic or ranking figures are stated because they were not measured for this site.",
    ],
    highlight:
      "Job listings, applications, events and employer workflows in one recruitment platform.",
    liveUrl: "https://www.careerdays.io/",
    featured: true,
    caseStudy: true,
    group: "featured",
    seo: {
      description:
        "Case study of CareerDays, a recruitment and advertising platform Ahmad Khan contributed to, covering job listings, applications, events, search and employer workflows.",
    },
  },
  {
    id: "shopify-product-migration",
    slug: "shopify-product-migration",
    title: "Shopify Multistore Product Migration",
    subtitle: "E-commerce Automation & Product Synchronization",
    category: "E-commerce Automation",
    shortDescription:
      "An automation solution designed to simplify product migration across multiple Shopify stores while maintaining product information and reducing repetitive operational tasks.",
    overview:
      "An automation tool for moving product catalogs across Shopify stores while keeping product information intact and reducing repetitive manual entry.",
    businessProblem:
      "Merchants operating more than one Shopify store were repeating product setup by hand. A migration needed to carry products, variants and related catalog data without turning every transfer into a manual project.",
    solution:
      "The tool batches product transfers between Shopify stores and keeps the catalog data that merchants rely on, including variants, images, pricing, inventory and metadata. It accounts for API rate limits, records failures for recovery, and includes backup and rollback so a migration can be reversed if data integrity is at risk.",
    role: "MERN Stack Developer",
    projectType: "E-commerce automation",
    organization: "Sourcing Square",
    contributions: [
      "Batch processing for large catalog transfers.",
      "API rate-limit handling during Shopify product operations.",
      "Product variant migration.",
      "Inventory synchronization.",
      "Preservation of pricing, images and metadata.",
      "Error recovery during failed or partial transfers.",
      "Backup and rollback workflows.",
      "Cross-store data synchronization.",
    ],
    features: [
      {
        title: "Multi-store transfer",
        description:
          "Products can be moved across Shopify stores without recreating each listing by hand.",
      },
      {
        title: "Catalog fidelity",
        description:
          "Variants, images, pricing, inventory and metadata travel with the product.",
      },
      {
        title: "Rate limits and batches",
        description:
          "Transfers are processed in batches with attention to Shopify API rate limits.",
      },
      {
        title: "Recovery",
        description:
          "Error recovery, backup and rollback protect catalog data when a migration does not complete cleanly.",
      },
    ],
    technologies: ["Shopify", "React", "Node.js", "Express.js", "MongoDB"],
    screenshots: [
      {
        src: "/shopify-product-migration.jpg",
        alt: "Shopify Multistore Product Migration graphic showing one-click product transfer from one Shopify store to another.",
        caption: "Product migration flow transferring catalog items between Shopify stores.",
      },
    ],
    results: [
      "The tool reduces repetitive catalog work by synchronizing product data across Shopify stores, including variants, inventory and metadata.",
      "No store counts or time-saved figures are stated because they were not provided.",
    ],
    featured: false,
    caseStudy: true,
    group: "additional",
    seo: {
      description:
        "Case study of a Shopify multistore product migration tool for batch catalog transfers, variant and inventory synchronization, and rollback.",
    },
  },
  {
    id: "try-before-you-buy",
    slug: "try-before-you-buy",
    title: "Try Before You Buy",
    subtitle: "Custom Shopify Application",
    category: "Custom Shopify Application",
    shortDescription:
      "A custom Shopify application supporting a trial-based purchasing model, enabling merchants to manage trial orders and associated customer purchasing workflows.",
    overview:
      "A custom Shopify application that lets merchants offer a trial purchase: the customer pays an initial amount, uses the product during a trial window, and can then move to a full purchase.",
    businessProblem:
      "Merchants wanted a try-before-you-buy model inside Shopify. A standard checkout charges the full price up front and does not track a trial window, a partial payment or the later decision to keep the product.",
    solution:
      "The app manages the trial as its own lifecycle. It creates the trial order, authorizes the initial payment, tracks the trial period and handles the transition after the trial. The workflow stays connected to Shopify checkout and orders so pricing, inventory and order status remain consistent with the store.",
    role: "MERN Stack Developer",
    projectType: "Custom Shopify application",
    organization: "Sourcing Square",
    contributions: [
      "Trial lifecycle management.",
      "Shopify order integration.",
      "Payment authorization for the initial trial amount.",
      "Trial-period tracking.",
      "Automated order status transitions after the trial.",
      "Checkout-related integration so trial pricing and inventory stay aligned with Shopify.",
      "Handling of partial payments and the later full charge.",
    ],
    features: [
      {
        title: "Trial orders",
        description:
          "Customers can start a trial by paying an initial amount rather than the full product price.",
      },
      {
        title: "Trial window",
        description: "The app tracks the trial period and the order state during it.",
      },
      {
        title: "Payment flow",
        description:
          "Payment authorization, the partial amount and the later full charge are handled as part of the trial.",
      },
      {
        title: "Shopify alignment",
        description:
          "Checkout, inventory and order status stay connected to Shopify rather than living in a separate spreadsheet.",
      },
    ],
    technologies: ["Shopify", "React", "Node.js", "Express.js", "MongoDB"],
    screenshots: [],
    results: [
      "Merchants can run a trial purchasing model inside Shopify, from the initial payment through trial tracking and the later order transition.",
      "No conversion-rate or revenue figures are stated because they were not measured for this site.",
    ],
    featured: false,
    caseStudy: true,
    group: "additional",
    seo: {
      description:
        "Case study of a custom Shopify try-before-you-buy application covering trial orders, payment authorization, trial tracking and order transitions.",
    },
  },
  {
    id: "shopify-seo-optimizer",
    slug: "shopify-seo-optimizer",
    title: "Shopify SEO Automation Platform",
    subtitle: "Technical SEO & Business Automation",
    category: "Technical SEO | Shopify",
    shortDescription:
      "A Shopify-focused application designed to simplify technical SEO through centralized management and bulk optimization functionality.",
    overview:
      "A Shopify application that centralizes technical SEO tasks so store owners can update metadata, image text, sitemaps and indexing controls without editing every resource by hand.",
    businessProblem:
      "Technical SEO on a Shopify catalog is repetitive. Titles, descriptions, image alt text, sitemaps and indexing rules are easy to neglect when they have to be changed one resource at a time.",
    solution:
      "The app gathers those tasks into bulk actions. Merchants can update meta titles and descriptions, set image alt text, generate HTML sitemaps for products, collections, blogs and pages, prepare metadata with Google Search Console in mind, and control 404 handling plus index or noindex behavior.",
    role: "MERN Stack Developer",
    projectType: "Shopify application",
    contributions: [
      "Bulk metadata management for titles and descriptions.",
      "Bulk image alt-text updates.",
      "HTML sitemap generation for products, collections, blogs and pages.",
      "404 management.",
      "Index and noindex controls.",
      "Meta configuration prepared for Google Search Console.",
    ],
    features: [
      {
        title: "Bulk metadata",
        description:
          "Meta titles and descriptions can be updated across resources instead of one page at a time.",
      },
      {
        title: "Image alt text",
        description: "Alt text can be applied in bulk across catalog images.",
      },
      {
        title: "Sitemaps",
        description:
          "HTML sitemaps can be generated for products, collections, blogs and pages.",
      },
      {
        title: "Indexing controls",
        description:
          "404 handling and index or noindex settings give the merchant a direct way to manage what should be searchable.",
      },
    ],
    technologies: ["Shopify", "React", "Node.js", "Express.js", "MongoDB"],
    screenshots: [],
    results: [
      "Store teams can manage technical SEO tasks in bulk, including metadata, alt text, sitemaps, 404s and indexing controls.",
      "No ranking or traffic improvements are claimed because they were not measured for this site.",
    ],
    featured: false,
    caseStudy: true,
    group: "additional",
    seo: {
      description:
        "Case study of a Shopify SEO application for bulk metadata, image alt text, sitemaps, 404 handling and indexing controls.",
    },
  },
  {
    id: "blog-management-system",
    slug: "blog-management-system",
    title: "Blog Management System",
    subtitle: "Authenticated publishing and administration",
    category: "Application Development",
    shortDescription:
      "A full-stack publishing application with authentication, role-based access, blog CRUD and an administration dashboard backed by REST APIs.",
    overview:
      "A full-stack application for publishing and administering blog content, with signed-in roles and a dashboard for content and user administration.",
    businessProblem:
      "The product needed controlled publishing: not every user should edit content, and administrators needed a dashboard rather than direct database access.",
    solution:
      "Authenticated users work within role-based permissions. Authors and administrators manage posts through CRUD workflows, and the dashboard is backed by REST APIs for the application data.",
    projectType: "Full-stack application",
    contributions: [
      "Authentication and role-based access control.",
      "Blog CRUD and an administration dashboard.",
      "REST APIs for application data and business logic.",
    ],
    features: [
      {
        title: "Role-based access",
        description:
          "Different users can be limited to the publishing actions they are allowed to perform.",
      },
      {
        title: "Content administration",
        description:
          "Posts can be created, edited and removed from a dashboard.",
      },
    ],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    screenshots: [],
    results: [
      "The application supports authenticated publishing, role-based administration and REST-backed content management.",
    ],
    featured: false,
    caseStudy: false,
    group: "archive",
    seo: {
      description:
        "Blog management system with authentication, role-based access and REST APIs.",
    },
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProjectsByGroup(group: ProjectGroup): Project[] {
  return projects.filter((project) => project.group === group);
}

export function getCaseStudies(): Project[] {
  return projects.filter((project) => project.caseStudy);
}

export function getCaseStudySlugs(): string[] {
  return getCaseStudies().map((project) => project.slug);
}

export function getCaseStudyBySlug(slug: string): Project | undefined {
  return getCaseStudies().find((project) => project.slug === slug);
}

export function getAdjacentCaseStudies(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const items = getCaseStudies();
  const index = items.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return {
    previous: index > 0 ? items[index - 1] : undefined,
    next: index < items.length - 1 ? items[index + 1] : undefined,
  };
}
