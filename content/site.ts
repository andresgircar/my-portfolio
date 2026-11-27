export const site = {
  name: "Andrés Giraldo",
  role: "UI/UX & Product Designer",
  title: "Andrés Giraldo · UI/UX & Product Designer",
  description:
    "UI/UX and product designer who ships: conversion-focused websites and AI-native products for US clients, from wireframes and Figma to production code.",
  /** Canonical origin: explicit env var → Vercel production domain → current live URL. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://my-portfolio-xi-bice.vercel.app"),
  email: "andresgircar@gmail.com",
  resume: "/resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/andresgiraldoc/",
    github: "https://github.com/andresgircar",
    krealab: "https://www.krealab.com.co/",
  },
} as const;

export const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  headline: "UI/UX & Product Designer who ships.",
  /** Preferred line breaks for the H1 (each part never wraps internally). */
  headlineLines: ["UI/UX & Product", "Designer who ships."],
  subline:
    "I design conversion-focused websites and AI-native products for US clients, from wireframes and Figma to production code.",
  facts: [
    { value: "7+ years", label: "in design" },
    { value: "100+", label: "websites built" },
    { value: "Remote", label: "from Colombia, overlapping Pacific Time" },
  ],
} as const;

export const skills = [
  {
    group: "Design",
    items: [
      "UI design",
      "UX flows",
      "Wireframing",
      "Prototyping",
      "Design systems",
      "Responsive design",
      "Conversion-focused landing pages",
      "Micro-interactions",
      "Marketing assets",
    ],
  },
  {
    group: "Figma",
    items: ["Components", "Auto layout", "Variants", "Interactive prototyping", "Shared libraries", "Developer handoff"],
  },
  {
    group: "Tools",
    items: ["Adobe Photoshop", "Illustrator", "Lovable", "Google Stitch", "Claude", "Webflow", "WordPress"],
  },
  {
    group: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Three.js"],
  },
] as const;

export const education = [
  { title: "Software Engineering (in progress)", school: "UTEL" },
  {
    title: "Design & Frontend certifications",
    school: "Platzi",
    detail: "Effective Design Systems, Design for Developers, Responsive Design: Mobile First, Frontend Developer",
  },
  { title: "Front-End Development Scholarship", school: "Alura Latam / Oracle Next Education" },
  { title: "Software Development Diploma", school: "Universidad Tecnológica de Pereira" },
] as const;
