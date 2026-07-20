/**
 * Single source of truth for all portfolio content.
 * Update copy, projects, skills and links here — components read from this file.
 */

export const profile = {
  name: "Aya Benohoud",
  brand: "AYA. SCARLET",
  alias: "Aya Scarlet",
  role: "Software Engineering Student",
  location: "Marrakech, Morocco",
  email: "ayabenohoudpro@gmail.com",
  github: "https://github.com/Scarlet-alt",
  linkedin: "https://www.linkedin.com/in/aya-benohoud-37b8b52a1/",
  cv: "/documents/Aya-Benohoud-CV.pdf",
  photo: "/assets/aya-profile.jpg",
} as const;

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  kicker: "learning by building",
  headlineLead: "Busy building",
  headlineHighlight: "real software",
  headlineTail: "for my future",
  paragraph:
    "From cloud computing and software engineering to automation tools and intelligent web apps, this portfolio showcases what I've built and learned so far.",
  technologies: ["React", "Docker", "AWS", "Laravel", "Java", "GitHub"],
  primaryCta: { label: "See my projects", href: "#projects" },
  secondaryCta: { label: "About my journey", href: "#journey" },
} as const;

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  status?: string;
  accent: string; // gradient stops for the placeholder visual
  tint: string; // solid accent used by the placeholder monogram
  href?: string; // real, verified link only (no invented URLs)
  hrefLabel?: string;
  disabledLabel?: string; // shown as a non-clickable, aria-disabled action
  // Optional real screenshot. Set `image` to a file under
  // /public/assets/projects/ (e.g. "/assets/projects/velora-dashboard.png");
  // if the file is missing the card falls back to the monogram placeholder.
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    slug: "velora",
    name: "Velora",
    tagline: "Marketplace Automation Assistant",
    description:
      "An automation assistant designed to help marketplace sellers monitor opportunities, apply configurable pricing rules and manage repetitive workflows.",
    technologies: ["Laravel", "React", "PostgreSQL", "Python", "Docker"],
    featured: true,
    accent: "from-[#F6E7C1] via-[#FBF3DE] to-[#FDF8EC]",
    tint: "#E0A526",
    href: "https://botvelora.com/",
    hrefLabel: "Visit website",
    // image: "/assets/projects/velora-dashboard.png",
    imageAlt: "Velora marketplace automation dashboard",
  },
  {
    slug: "terramind",
    name: "TerraMind AI",
    tagline: "Intelligent Agriculture Recommendations",
    description:
      "A recommendation interface that turns agricultural data into clear, actionable guidance for smarter, more sustainable decisions.",
    technologies: ["React", "TypeScript", "TanStack", "Tailwind"],
    accent: "from-[#E4EFDD] via-[#EFF6EA] to-[#F6FAF3]",
    tint: "#5E9C4F",
    href: "https://github.com/Scarlet-alt/Agri-Ai",
    hrefLabel: "View repository",
    // image: "/assets/projects/terramind-ai.png",
    imageAlt: "TerraMind AI agriculture recommendations interface",
  },
  {
    slug: "parking",
    name: "Intelligent Parking Management System",
    tagline: "Real-time parking allocation & tracking",
    description:
      "A management system that tracks availability and streamlines parking operations from a single, reliable back office.",
    technologies: ["Java", "Spring Boot", "SQL Server"],
    accent: "from-[#DFE9F4] via-[#ECF2F9] to-[#F4F7FB]",
    tint: "#3F72B0",
    href: "https://github.com/Scarlet-alt/parking-web",
    hrefLabel: "View repository",
    // image: "/assets/projects/parking-system.png",
    imageAlt: "Intelligent parking management system interface",
  },
  {
    slug: "cloud-infra",
    name: "Automated and Scalable Cloud Infrastructure",
    tagline: "Infrastructure as code, provisioned on demand",
    description:
      "A reproducible cloud foundation provisioned and configured through automation for reliable, scalable deployments.",
    technologies: ["AWS", "Docker", "Ansible", "Linux"],
    accent: "from-[#F3E1E8] via-[#F9EDF1] to-[#FBF4F6]",
    tint: "#C06089",
    disabledLabel: "Case study coming soon",
    // image: "/assets/projects/cloud-infrastructure.png",
    imageAlt: "Cloud infrastructure architecture diagram",
  },
  {
    slug: "lumagear",
    name: "LumaGear",
    tagline: "Photography Equipment Store",
    description:
      "A modern storefront for photography gear with a streamlined catalogue and checkout experience.",
    technologies: ["Laravel", "React", "Stripe"],
    status: "In development",
    accent: "from-[#E7E0F3] via-[#EFEAF8] to-[#F5F1FB]",
    tint: "#7B5EA8",
    disabledLabel: "In development",
    // image: "/assets/projects/lumagear.png",
    imageAlt: "LumaGear photography equipment store",
  },
];

export type TimelineCard = {
  institution: string;
  period: string;
  title: string;
  description: string;
};

export const journey: TimelineCard[] = [
  {
    institution: "OFPPT",
    period: "2023–2025",
    title: "Specialized Technician in Digital Infrastructure / Cloud Computing",
    description:
      "System administration, networking, virtualization, cloud computing, security and automation.",
  },
  {
    institution: "EMSI",
    period: "2025–Present",
    title: "Engineering Cycle in Software Engineering / IIR",
    description:
      "Software engineering, object-oriented programming, databases, systems, networking and applied mathematics.",
  },
];

export type AcademicBuild = {
  name: string;
  description: string;
  tech: string;
};

export const academicBuilds: AcademicBuild[] = [
  {
    name: "Library Management System",
    description: "C++ academic application.",
    tech: "C++",
  },
  {
    name: "Personal Budget Manager",
    description: "Laravel academic application.",
    tech: "Laravel",
  },
];

export const skills: string[] = [
  "C++",
  "Python",
  "Spring Boot",
  "SQL Server",
  "Linux",
  "Git",
  "Ansible",
  "Docker",
  "AWS",
  "Laravel",
  "React",
];

export const aboutQualities = [
  "Clean code & best practices",
  "Cloud & DevOps enthusiast",
  "Continuous learner",
  "Strong communication",
] as const;

export const aboutParagraphs = [
  "I'm a software engineering student based in Marrakech, passionate about building practical and impactful digital solutions.",
  "My journey started with infrastructure and cloud computing before expanding into software engineering, intelligent applications and automation.",
  "Alongside engineering, my experience in content and social media has strengthened my communication, storytelling and project-management skills.",
] as const;
