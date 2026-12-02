export type NavItem = { label: string; href: string };

export type TechIcon = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: { src: string; alt: string; width: number; height: number };
  href: string;
  ctaLabel: string;
};

export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  description: string;
  accent?: boolean;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: { src: string; alt: string; width: number; height: number };
};

export type CareerEntry = {
  year: string;
  role: string;
  description: string;
  side: "left" | "right";
  current?: boolean;
  /** branch tick that connects the entry to the vertical timeline (desktop) */
  tick: { x: number; width: number };
};

export type ContactLink = {
  label: string;
  href: string;
  icon: string;
  external: boolean;
  indent: number;
};

export const site = {
  name: "Toto Jati Wijayanto",
  role: "Frontend Developer",
  email: "mailto:totojatiwijayanto.051101@gmail.com",
  description:
    "Portfolio of Toto Jati Wijayanto, frontend developer building modern web applications with React.js, Next.js and TypeScript.",
  url: "https://totojati.dev",
} as const;

export const nav: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Certificates", href: "#certificates" },
  { label: "Career", href: "#career" },
];

export const hero = {
  name: "Toto Jati Wijayanto",
  navCta: { label: "Contact me", href: "#contact" },
  headline: { first: "Frontend", second: "Developer" },
  intro:
    "I build and maintain modern web applications with React.js, Next.js and TypeScript.",
  note: "I also use Tailwind CSS, Git and C#.",
  actions: [
    { label: "See my projects", href: "#work", variant: "accent" as const },
    { label: "Download resume", href: "/CV-TOTI.pdf", variant: "outline" as const },
  ],
  tech: [
    { name: "React", src: "/images/icon-react.webp", width: 100, height: 100 },
    { name: "Next.js", src: "/images/icon-nextjs.webp", width: 100, height: 100 },
    {
      name: "TypeScript",
      src: "/images/icon-typescript.webp",
      width: 100,
      height: 100,
    },
    { name: "Node.js", src: "/images/icon-nodejs.webp", width: 100, height: 100 },
    { name: "Unity", src: "/images/icon-unity.webp", width: 100, height: 100 },
    { name: "Docker", src: "/images/icon-docker.webp", width: 100, height: 100 },
  ] satisfies TechIcon[],
  portrait: {
    src: "/images/portrait.webp",
    alt: "Portrait of Toto Jati Wijayanto",
    width: 836,
    height: 869,
  },
};

export const sections = {
  work: { label: "01 / WORK", heading: "Selected work" },
  about: { label: "02 / ABOUT", heading: "About", educationLabel: "Education" },
  certificates: { label: "03 / CERTIFICATES", heading: "Certificates" },
  career: { label: "04 / CAREER", heading: "Career" },
  contact: { label: "05 / CONTACT" },
} as const;

export const projects: Project[] = [
  {
    id: "chronoxia",
    title: "Chronoxia NFT",
    description:
      "Chronoxia is an online multiplayer role-playing game. Players make transactions with each other on a blockchain.",
    stack: ["React.js", "Docker", "Sass"],
    image: {
      src: "/images/project-chronoxia.webp",
      alt: "Chronoxia NFT landing page with a floating island game scene",
      width: 3420,
      height: 1906,
    },
    href: "https://chronoxia-nft.vercel.app",
    ctaLabel: "Open project",
  },
  {
    id: "qarir-generator",
    title: "Qarir Generator",
    description:
      "A web application for generating Qarir content.",
    stack: ["React.js", "Docker", "Sass"],
    image: {
      src: "/images/project-qarir-generator.webp",
      alt: "Qarir Generator landing page with a floating island game scene",
      width: 3420,
      height: 1906,
    },
    href: "https://qarir-generator.vercel.app",
    ctaLabel: "Open project",
  },
];

export const about = {
  watermark: "About",
  bio: [
    "Experienced in building and maintaining modern web applications with React.js, Next.js, and TypeScript. Skilled in creating responsive, reusable UI components, integrating REST APIs, managing forms and data tables, and implementing authentication and role-based authorization.",
    "Also experienced in frontend game development and cross-functional collaboration, with a focus on maintainable code and reliable, user-friendly applications.",
  ],
  education: [
    {
      degree: "Bachelor's Degree, Information System",
      institution: "Universitas Terbuka",
      period: "2025 to present",
      description:
        "Focused on information systems development and technology-driven business solutions, with studies in systems analysis and design, software engineering, database management, business processes, information technology, and project management.",
    },
    {
      degree: "Vocational High School, Multimedia",
      institution: "SMKN 1 Cibinong",
      period: "2017 to 2020",
      description:
        "Studied multimedia production and digital content development, covering web development with HTML, CSS, JavaScript, PHP, and Bootstrap, alongside 2D/3D design, animation, photography, and videography.",
      accent: true,
    },
  ] satisfies EducationEntry[],
};

export const certificates: Certificate[] = [
  {
    id: "dicoding",
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding",
    year: "2025",
    image: {
      src: "/images/cert-dicoding.webp",
      alt: "Dicoding certificate for Belajar Dasar Pemrograman JavaScript",
      width: 1596,
      height: 1130,
    },
  },
  {
    id: "pirple",
    title: "Frontend Fundamentals",
    issuer: "Pirple",
    year: "2020",
    image: {
      src: "/images/cert-pirple.webp",
      alt: "Pirple certificate of completion for Frontend Fundamentals",
      width: 1602,
      height: 1232,
    },
  },
];

export const career: CareerEntry[] = [
  {
    year: "2021",
    role: "Mesail Creative Hub",
    description:
      "Started my career in an IT services startup, building web interfaces and contributing to various digital projects, including educational game development.",
    side: "left",
    tick: { x: 604, width: 156 },
  },
  {
    year: "2022",
    role: "Fiverr",
    description:
      "Collaborated on freelance projects through Fiverr, specializing in 2D game development and pixel art platformers.",
    side: "right",
    tick: { x: 760, width: 96 },
  },
  {
    year: "2023",
    role: "Falah Inovasi Teknologi",
    description:
      "Focused on developing admin panels and data management interfaces for Unity-based simulator applications.",
    side: "left",
    tick: { x: 544, width: 216 },
  },
  {
    year: "Now",
    role: "Next step",
    description:
      "Continuously growing as a developer, exploring new technologies, and taking on meaningful challenges to build impactful digital experiences.",
    side: "right",
    current: true,
    tick: { x: 760, width: 176 },
  },
];

export const contact = {
  headline: ["Let's work", "together."],
  body: "Do you have a job offer or a project? Tell me about it.",
  cta: { label: "Send an email", href: `mailto:${site.email}` },
  links: [
    {
      label: "GitHub",
      href: "https://github.com/totiw",
      icon: "↗",
      external: true,
      indent: 120,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/toto-jati-wijayanto/",
      icon: "↗",
      external: true,
      indent: 320,
    },
    {
      label: "Resume",
      href: "/CV-TOTI.pdf",
      icon: "↓",
      external: false,
      indent: 520,
    },
  ] satisfies ContactLink[],
  footer: "Toto Jati Wijayanto, Frontend Developer",
};
