export const site = {
  name: "Andrés Giraldo",
  role: "UI/UX & Product Designer",
  title: "Andrés Giraldo · UI/UX & Product Designer",
  description:
    "Andrés Giraldo is a UI/UX and product designer who ships: conversion-focused websites and AI-native products for US clients, from wireframes and Figma to production code.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-portfolio-xi-bice.vercel.app",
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
