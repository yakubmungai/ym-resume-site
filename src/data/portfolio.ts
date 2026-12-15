/**
 * Structured content: links, résumé paths, project metadata and images.
 * Display copy (bio, taglines, localized project text) lives in translations.ts.
 */

export interface PersonalInfo {
  name: string;
  legalName: string;
  aliases: string[];
  university: string;
  graduation: string;
  location: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
  };
  resumes: {
    swe: string;
  };
}
import headshotAIImage from '../assets/headshot_ai.png';
import kosmosImage from '../assets/kosmos.webp';
import macroIqImage from '../assets/macroiq.webp';
import portfolioPreviewImage from '../assets/jacobos.webp';
import tanshaPreviewImage from '../assets/tansha.webp';
import craftedByDnaPreviewImage from '../assets/dna.webp';
import pricebookImage from '../assets/pricebook.webp';

export const PERSONAL_INFO: PersonalInfo = {
  name: "Jacob J. Mungai",
  legalName: "Yakub J. Mungai",
  aliases: ["Yakub Joseph Mungai", "Jacob Joseph Mungai", "Jacob JJ Mungai"],
  university: "University of Florida",
  graduation: "Fall 2025",
  location: "Houston, TX",
  email: "yakubmungai@gmail.com",
  links: {
    github: "https://github.com/yakubmungai",
    linkedin: "https://www.linkedin.com/in/yakubjmungai/",
  },
  resumes: {
    swe: "/resumes/Yakub_Mungai_Resume.pdf"
  }
};

/** Where a piece of work stands. Drives the status dot in jacob/os. */
export type WorkStatus = 'live' | 'in-build' | 'research';

export interface WorkItem {
  id: number;
  /** URL-safe id: deep links (`/?open=kosmos`), terminal `open <slug>`. */
  slug: string;
  title: string;
  category: string;
  /** One line for list rows. */
  blurb: string;
  description: string;
  image: string;
  href?: string;
  status: WorkStatus;
  /** Signature color: icon tile, focus glow, wallpaper tint. Keep in sync with --color-app-* in index.css. */
  hue: string;
  tags: string[];
  isLive?: boolean;
  size?: string;
  hidden?: boolean;
}

export const PROJECTS: WorkItem[] = [
  {
    id: 1,
    slug: "headshotai",
    title: "HeadshotAI",
    blurb: "Discord bot that turns casual photos into studio headshots",
    status: "research",
    hue: "#A1A1A1",
    tags: ["Python", "Gemini AI", "Discord"],
    category: "AI & Computer Vision",
    description: "An AI-powered Discord bot that transforms casual photos into polished professional headshots. Integrates Google Gemini AI to apply DSLR-quality lighting and enhance image clarity asynchronously.",
    image: headshotAIImage,
    href: "https://github.com/yakubmungai/Discord-Headshot-Bot",
    size: "small",
    hidden: true
  },
  {
    id: 2,
    slug: "kosmos",
    title: "Project KOSMOS",
    blurb: "AI agents that fly spacecraft from plain English",
    status: "research",
    hue: "#8B7CF6",
    tags: ["Python", "LangChain", "Multi-agent AI", "kRPC"],
    category: "AI & Aerospace",
    description: "UF senior capstone, built by a team of three. A planner, a code generator, an auditor and a skill library work together to fly a launch, a Mun transfer and a Mun landing in Kerbal Space Program. I built the audit agent: it critiques each attempt for the code generator's next try and gives a pass/fail verdict that decides whether to retry or save the skill.",
    image: kosmosImage,
    href: "https://github.com/cjohnson74/KOSMOS",
    size: "small"
  },
  {
    id: 3,
    slug: "macroiq",
    title: "Macro iQ",
    blurb: "AI macro coach for iOS: log meals by photo, barcode or voice",
    status: "in-build",
    hue: "#F97362",
    tags: ["Expo", "React Native", "Node", "MongoDB"],
    category: "HealthTech & Mobile AI",
    description: "I'm the founding product engineer on a three-person team. You log a meal by photo, barcode, text or voice. Daily targets come from a fixed clinical formula (Mifflin–St Jeor), not a guess from an AI model. I build it with AI coding agents: I write the specs, review and test every change, and ship builds to testers. Expo and React Native on a Node, Express and MongoDB API.",
    image: macroIqImage,
    // Private repo: no public link until macroiq.app / the App Store listing is live.
    href: undefined,
    size: "small"
  },
  {
    id: 7,
    slug: "pricebook",
    title: "Price-book automation",
    blurb: "Turns a 99-page price-book PDF into Excel and back",
    status: "live",
    hue: "#3DD68C",
    tags: ["Python", "PDF", "Excel"],
    category: "Python · Paid client work",
    description: "Python tool for a closet-design franchise. It turns a 99-page corporate price-book PDF into an editable Excel workbook with bulk repricing, then writes the new prices back into the original PDF for the owner's 50 salespeople. Paid client work, delivered October 2026.",
    image: pricebookImage,
    // Private client repo.
    href: undefined,
    size: "small"
  },
];

export const WEB_SHOWCASE: WorkItem[] = [
  {
    id: 6,
    slug: "dna",
    title: "Crafted by DNA",
    blurb: "Portfolio for a creative director and filmmaker",
    status: "live",
    hue: "#F5A524",
    category: "Creative Director & Filmmaker Portfolio",
    description: "Large video and image layouts, and a contact form that sends inquiries by email through a serverless function. React, Vite, Tailwind and Motion. Paid client work.",
    tags: ["React", "Vite", "Tailwind", "Resend"],
    href: "https://craftedbydna.com",
    isLive: true,
    image: craftedByDnaPreviewImage
  },
  {
    id: 5,
    slug: "tansha",
    title: "Tanzania Sharing Association",
    blurb: "Member site for a Tanzanian diaspora mutual-aid society",
    status: "live",
    hue: "#2DD4BF",
    category: "Non-Profit Tech",
    description: "Bilingual (English/Swahili) site for a 136-member Houston nonprofit. Membership, renewal and benefit-claim forms go straight to the admins' inbox, so turnaround went from days or weeks to instant across 50+ submissions. A member portal is built and waiting on board approval. Next.js, Tailwind and Resend.",
    tags: ["Next.js", "Tailwind", "Resend"],
    href: "https://tansha.org",
    isLive: true,
    image: tanshaPreviewImage
  },
  {
    id: 4,
    slug: "jacob-os",
    title: "jacob/os",
    blurb: "The desktop version of this site",
    status: "live",
    hue: "#4285F4",
    href: "https://github.com/yakubmungai/ym-resume-site",
    category: "Web engineering",
    description: "A window manager, a terminal and a 3D globe, built with React 19, Motion and custom GLSL shaders. The source is on GitHub.",
    tags: ["React", "Three.js", "GLSL", "Motion"],
    isLive: true,
    image: portfolioPreviewImage
  },
];

export const SKILLS = [
  "Python", "TypeScript", "JavaScript", "SQL",
  "C++", "React Native", "Next.js", "Node.js",
  "PostgreSQL", "MongoDB", "LangChain", "LLM APIs",
  "Tailwind", "Git", "pytest", "Vercel"
];
