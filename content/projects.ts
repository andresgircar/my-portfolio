import type { StaticImageData } from "next/image";

import diruaCover from "@/public/work/dirua/cover.webp";
import diruaMobile from "@/public/work/dirua/mobile.webp";
import atlCover from "@/public/work/atlanta-trichology/cover.webp";
import atlEvalDesktop from "@/public/work/atlanta-trichology/eval-desktop.webp";
import atlEvalMobile from "@/public/work/atlanta-trichology/eval-mobile.webp";
import chao from "@/public/work/dental-clinic-websites/chao.webp";
import jace from "@/public/work/dental-clinic-websites/jace.webp";
import smileBright from "@/public/work/dental-clinic-websites/smilebright.webp";
import desertSmiles from "@/public/work/dental-clinic-websites/desertsmiles.webp";
import dentalBright from "@/public/work/dental-clinic-websites/dentalbright.webp";
import rushCover from "@/public/work/dental-rush/cover.webp";
import rushMobile from "@/public/work/dental-rush/mobile.webp";

/* ------------------------------------------------------------------
   Placeholders: anything not supplied yet is a `todo(...)` value. It
   renders as a clearly marked "TODO" block on the site, so nothing is
   invented. Replace the todo() call with real text/images when ready.
   ------------------------------------------------------------------ */
export type Todo = { todo: string };
export const todo = (note: string): Todo => ({ todo: note });
export const isTodo = (v: unknown): v is Todo => typeof v === "object" && v !== null && "todo" in v;

export type Text = string | Todo;

/**
 * TODO placeholders render in development only. Production builds hide every
 * field/section that is still a TODO. Set NEXT_PUBLIC_SHOW_TODOS=true to show
 * them in a production build (e.g. a private preview).
 */
export const SHOW_TODOS =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_TODOS === "true";

/** true when the value exists and is either real content or a TODO we're allowed to show */
export const isVisible = (v: Text | null | undefined): v is Text => v != null && (SHOW_TODOS || !isTodo(v));
export const isVisibleShot = (s: Shot) => SHOW_TODOS || s.src !== null;

export type Shot = {
  /** null → placeholder box with `alt` used as the TODO label */
  src: StaticImageData | null;
  alt: string;
  caption?: string;
  /** "mobile" renders a narrow portrait frame */
  device?: "desktop" | "mobile";
};

export type Decision = { title: Text; body: Text; image: Shot };

export type Project = {
  slug: string;
  title: string;
  /** e.g. "AI-native personal finance SaaS" */
  category: string;
  /** One line shown on the home-page card. */
  cardLine: string;
  summary: string;
  tags: string[];
  status?: "Private" | "In development";
  cover: Shot;
  /** Shown under the cover on the card and the case study. */
  coverCaption?: string;
  links: { label: string; href: string }[];
  role: Text;
  timeline: Text;
  tools: Text;
  problem: Text;
  /** Process: wireframes → Figma → iterations */
  process: Shot[];
  /** Extra real screenshots shown after the process gallery (optional). */
  gallery?: { title: string; shots: Shot[] };
  decisions: Decision[];
  designSystem: Text | null;
  outcome: Text;
  next: Text;
};

const processTodos = (name: string): Shot[] => [
  { src: null, alt: `TODO: add ${name} wireframes`, caption: "Wireframes" },
  { src: null, alt: `TODO: add ${name} Figma designs`, caption: "Figma design" },
  { src: null, alt: `TODO: add ${name} iterations (before → after)`, caption: "Iterations" },
];

export const projects: Project[] = [
  {
    slug: "dirua",
    title: "Dirua",
    category: "AI-native personal finance SaaS",
    cardLine: "Log an expense by chat, voice note or receipt photo. The AI drafts it; you approve in one tap.",
    summary:
      "Users log expenses by chat, voice note or receipt photo; the AI drafts the entry and the user approves it in one tap.",
    tags: ["Product design", "AI UX", "Mobile"],
    cover: { src: diruaCover, alt: "Dirua landing page in Spanish: headline, sign-up buttons and a phone mockup of the app dashboard" },
    coverCaption: "Built for the Colombian market; the product UI is in Spanish.",
    links: [{ label: "web.dirua.app", href: "https://web.dirua.app/" }],
    role: todo("add your role on Dirua"),
    timeline: todo("add timeline"),
    tools: todo("add tools used"),
    problem: {
      todo:
        "expand into 2–3 sentences. Supplied so far: the challenge was making budgets, savings goals and multiple accounts feel simple on a phone.",
    },
    process: processTodos("Dirua"),
    gallery: {
      title: "Live product",
      shots: [
        { src: diruaMobile, alt: "Dirua landing page in Spanish on a phone, with the headline and sign-up buttons", device: "mobile", caption: "Mobile landing page" },
      ],
    },
    decisions: [
      {
        title: "Three ways to log, one review step",
        body: "Expenses can be logged by chat, voice note or a photo of the receipt.",
        image: { src: null, alt: "TODO: add screens of chat, voice and receipt-photo logging" },
      },
      {
        title: "The AI drafts, the user approves",
        body: "The AI turns the input into a draft entry; the user approves it with a single tap.",
        image: { src: null, alt: "TODO: add the draft → one-tap approval screen" },
      },
      {
        title: "Budgets, goals and accounts on a small screen",
        body: { todo: "describe how you made budgets, savings goals and multiple accounts feel simple on a phone" },
        image: { src: null, alt: "TODO: add budgets / savings goals / accounts screens" },
      },
    ],
    designSystem: todo("describe the Dirua component library (or remove this section)"),
    outcome: todo("add outcome (no invented metrics)"),
    next: todo("add what you'd improve next"),
  },
  {
    slug: "atlanta-trichology",
    title: "Atlanta Trichology",
    category: "Clinic website + patient evaluation tool",
    cardLine: "A clinic site and a multi-step evaluation flow where patients upload scalp photos before booking.",
    summary:
      "A hair-loss clinic website with a video hero, interactive case studies and a swipeable guide, plus a multi-step evaluation tool where patients upload scalp photos and answer a questionnaire before booking.",
    tags: ["Healthcare", "Conversion", "UX flow"],
    cover: { src: atlCover, alt: "Atlanta Trichology homepage: video hero with the headline “Hair Loss is an inside job” and booking buttons" },
    links: [
      { label: "atlantatrichology.com", href: "https://atlantatrichology.com/" },
      { label: "Evaluation tool", href: "https://evaltool.atlantatrichology.com/" },
    ],
    role: todo("add your role"),
    timeline: todo("add timeline"),
    tools: todo("add tools used"),
    problem: todo("add the problem (2–3 sentences)"),
    process: processTodos("Atlanta Trichology"),
    gallery: {
      title: "Patient evaluation tool",
      shots: [
        { src: atlEvalDesktop, alt: "Evaluation tool start screen: “Understand what’s really happening with your hair” with a Start button", caption: "Evaluation entry, desktop" },
        { src: atlEvalMobile, alt: "Evaluation tool start screen on a phone", caption: "Evaluation entry, mobile", device: "mobile" },
      ],
    },
    decisions: [
      {
        title: "Interactive before / during / after case studies",
        body: "Interactive case studies show a patient’s before, during and after.",
        image: { src: null, alt: "TODO: add the before/during/after case-study component" },
      },
      {
        title: "A swipeable guide to 10 root causes",
        body: "The 10 root causes of hair loss are presented as a swipeable guide.",
        image: { src: null, alt: "TODO: add the swipeable root-causes guide" },
      },
      {
        title: "Evaluation before booking",
        body: "A multi-step flow asks patients to upload scalp photos and answer a questionnaire before they book.",
        image: { src: null, alt: "TODO: add the photo-upload and questionnaire steps" },
      },
    ],
    designSystem: todo("describe components shared between the site and the evaluation tool (or remove)"),
    outcome: todo("add outcome (no invented metrics)"),
    next: todo("add what you'd improve next"),
  },
  {
    slug: "dental-clinic-websites",
    title: "Dental clinic websites & landing pages",
    category: "Web design for US dental practices",
    cardLine: "Full sites and service landing pages for US dental practices, built from one reusable landing-page template.",
    summary:
      "Full websites and focused landing pages (dental implants, emergency care) for US dental practices, built from a reusable landing-page template so every clinic page shares proven sections.",
    tags: ["Web design", "Landing pages", "Design system"],
    cover: { src: chao, alt: "Chao Dental Studio homepage: headline, dentist portrait, new-patient offer and key stats" },
    links: [
      { label: "Chao Dental Studio", href: "https://www.chaodentalstudio.com/" },
      { label: "Jace Dental Care", href: "https://jacedentalcare.com/" },
      { label: "Smile Bright DMD", href: "https://smilebrightdmd.com/" },
      { label: "Desert Smiles · Implants", href: "https://implant.desertsmiles.us/" },
      { label: "Dental Bright TX · Emergency", href: "https://emergency.dentalbrighttx.us/" },
    ],
    role: todo("add your role"),
    timeline: todo("add timeline"),
    tools: todo("add tools used"),
    problem: todo("add the problem (2–3 sentences)"),
    process: processTodos("dental clinic"),
    gallery: {
      title: "Sites and landing pages",
      shots: [
        { src: jace, alt: "Jace Dental Care homepage with a full-bleed photo and the headline “Trusted Dental Care”", caption: "Jace Dental Care · full site" },
        { src: smileBright, alt: "Smile Bright Dental homepage: “Trusted Dentist in Edison, NJ” with team photos", caption: "Smile Bright DMD · full site" },
        { src: desertSmiles, alt: "Desert Smiles landing page for single dental implants with a consultation form", caption: "Desert Smiles · dental implants landing page" },
        { src: dentalBright, alt: "Dental Bright landing page: “Dental pain deserves gentle care” with emergency booking", caption: "Dental Bright TX · emergency care landing page" },
      ],
    },
    decisions: [
      {
        title: "One reusable landing-page template",
        body: "Every clinic page is built from the same reusable template, so they all share proven sections.",
        image: { src: null, alt: "TODO: add the template's section library" },
      },
      {
        title: "Landing pages focused on a single service",
        body: "Dental implants (Desert Smiles) and emergency care (Dental Bright TX) each get a dedicated landing page.",
        image: { src: null, alt: "TODO: add a landing-page wireframe" },
      },
      {
        title: todo("third decision title"),
        body: todo("add a third key design decision"),
        image: { src: null, alt: "TODO: add image for the third decision" },
      },
    ],
    designSystem: {
      todo: "document the landing-page template's sections and components (supplied so far: a reusable template shared by every clinic page)",
    },
    outcome: todo("add outcome (no invented metrics)"),
    next: todo("add what you'd improve next"),
  },
  {
    slug: "credisuarez",
    title: "Credisuarez",
    category: "B2B inventory & credit management app",
    cardLine: "Inventory, customer credit and payment schedules in one clear daily-use interface.",
    summary:
      "Turned inventory, customer credit and payment schedules into a clear daily-use interface, with SMS reminders, an AI assistant and one-tap receipt printing from phones and desktops.",
    tags: ["B2B", "Complex workflows"],
    status: "Private",
    cover: { src: null, alt: "TODO: add a Credisuarez cover image (private app, use an anonymized screen)" },
    links: [],
    role: todo("add your role"),
    timeline: todo("add timeline"),
    tools: todo("add tools used"),
    problem: todo("add the problem (2–3 sentences)"),
    process: processTodos("Credisuarez"),
    decisions: [
      {
        title: "One-tap receipt printing",
        body: "Receipts print in one tap from both phones and desktops.",
        image: { src: null, alt: "TODO: add the receipt printing flow" },
      },
      {
        title: "SMS payment reminders",
        body: "SMS reminders are part of the credit and payment-schedule workflow.",
        image: { src: null, alt: "TODO: add the payment schedule / reminder screen" },
      },
      {
        title: "An AI assistant inside the workflow",
        body: { todo: "describe what the AI assistant does for staff" },
        image: { src: null, alt: "TODO: add the AI assistant screen" },
      },
    ],
    designSystem: todo("describe components used (or remove)"),
    outcome: todo("add outcome (no invented metrics)"),
    next: todo("add what you'd improve next"),
  },
  {
    slug: "dental-rush",
    title: "Dental Rush",
    category: "3D web game for dental waiting rooms",
    cardLine: "A 90-second game patients open from a QR code in the waiting room.",
    summary:
      "A 90-second 3D web game patients open from a QR code in a dental waiting room. I designed the characters, environment and game loop.",
    tags: ["Interaction", "Motion", "3D"],
    status: "In development",
    cover: { src: rushCover, alt: "Dental Rush start screen: a cartoon dentist character next to a green Play button" },
    links: [{ label: "Play the prototype", href: "https://dental-games-three.vercel.app/" }],
    role: "Character, environment and game-loop design",
    timeline: todo("add timeline"),
    tools: todo("add tools used"),
    problem: todo("add the problem (2–3 sentences)"),
    process: processTodos("Dental Rush"),
    gallery: {
      title: "Prototype",
      shots: [{ src: rushMobile, alt: "Dental Rush start screen on a phone", device: "mobile", caption: "Start screen on mobile" }],
    },
    decisions: [
      {
        title: "Opened from a QR code",
        body: "Patients start the game by scanning a QR code in the waiting room.",
        image: { src: null, alt: "TODO: add the QR entry point / waiting-room context" },
      },
      {
        title: "A 90-second game loop",
        body: "Each session lasts 90 seconds.",
        image: { src: null, alt: "TODO: add game-loop diagram or gameplay" },
      },
      {
        title: "Characters and environment",
        body: { todo: "describe the character and environment design choices" },
        image: { src: null, alt: "TODO: add character / environment sheets" },
      },
    ],
    designSystem: null,
    outcome: todo("add status / outcome (project in development)"),
    next: todo("add what's next"),
  },
];

/* ------------------------------------------------------------------
   Case-study publishing. A project gets its /work/[slug] page
   automatically once these three are real content (not TODO):
     · problem
     · process: every process image has a src
     · outcome
   Until then its home card links straight to the live site (links[0])
   in a new tab, or isn't a link at all if there's no public URL.
   ------------------------------------------------------------------ */
export const hasCaseStudy = (p: Project) =>
  !isTodo(p.problem) && p.process.length > 0 && p.process.every((s) => s.src !== null) && !isTodo(p.outcome);

export type CardTarget =
  | { kind: "case-study"; href: string }
  | { kind: "external"; href: string; label: string }
  | { kind: "none" };

export function cardTarget(p: Project): CardTarget {
  if (hasCaseStudy(p)) return { kind: "case-study", href: `/work/${p.slug}` };
  const link = p.links[0];
  return link ? { kind: "external", href: link.href, label: link.label } : { kind: "none" };
}

/**
 * Projects with a page at /work/[slug]. Drafts are included only while TODOs
 * are shown (npm run dev, or NEXT_PUBLIC_SHOW_TODOS=true) so you can fill them in.
 * Production builds generate pages for published case studies only.
 */
export const caseStudyProjects = projects.filter((p) => hasCaseStudy(p) || SHOW_TODOS);

export const getProject = (slug: string) => caseStudyProjects.find((p) => p.slug === slug);

/** Prev/next among projects that have a case-study page. */
export function getAdjacent(slug: string) {
  const i = caseStudyProjects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? caseStudyProjects[i - 1] : null,
    next: i >= 0 && i < caseStudyProjects.length - 1 ? caseStudyProjects[i + 1] : null,
  };
}
