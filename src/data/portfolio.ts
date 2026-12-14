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
    ba: string;
  };
}
import headshotAIImage from '../assets/headshot_ai.png';
import kosmosImage from '../assets/kosmos.webp';
import macroIqImage from '../assets/macroiq.webp';
import portfolioPreviewImage from '../assets/jacobos.webp';
import tanshaPreviewImage from '../assets/tansha.webp';
import craftedByDnaPreviewImage from '../assets/dna.webp';

export const PERSONAL_INFO: PersonalInfo = {
  name: "Jacob J. Mungai",
  legalName: "Yakub J. Mungai",
  aliases: ["Yakub Joseph Mungai", "Jacob Joseph Mungai", "Jacob JJ Mungai"],
  university: "University of Florida",
  graduation: "Fall 2025",
  location: "Houston, TX / Tanzania",
  email: "yakubmungai@gmail.com",
  links: {
    github: "https://github.com/yakubmungai",
    linkedin: "https://www.linkedin.com/in/yakubjmungai/",
  },
  resumes: {
    swe: "/resumes/Yakub_Mungai_2026_SWE_Resume.pdf",
    ba: "/resumes/Yakub_Mungai_2026_BA_Resume.pdf"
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
    tags: ["Python", "Multi-agent AI", "kRPC"],
    category: "AI & Aerospace",
    description: "A team senior capstone. You give a command in plain English, and agents turn it into a mission plan and fly it in Kerbal Space Program. I built the critic agent, which reads flight data as the mission runs, writes an assessment and issues corrections.",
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
    description: "I'm co-founder and lead developer. You log a meal by photo, barcode, text or voice. Daily targets are calculated with fixed rules, not guessed by an AI model. Built with Expo and React Native on a Node, Express and MongoDB API.",
    image: macroIqImage,
    // Private repo: no public link until macroiq.app / the App Store listing is live.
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
    description: "Large video and image layouts, with a contact form that sends inquiries by email. Built with SvelteKit and Tailwind.",
    tags: ["SvelteKit", "Tailwind", "Resend"],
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
    description: "Registration, membership renewals and benefit claims moved from manual work to online forms. Built with SvelteKit, Tailwind and Node.js.",
    tags: ["SvelteKit", "Tailwind", "Node.js"],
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
    description: "A window manager, a terminal and a 3D globe, built with React 19, Motion and hand-written GLSL. The source is on GitHub.",
    tags: ["React", "Three.js", "GLSL", "Motion"],
    isLive: true,
    image: portfolioPreviewImage
  },
];

export const SKILLS = [
  "Python", "Java", "C++", "SQL",
  "React", "SvelteKit", "Three.js", "Tailwind",
  "Gemini AI", "OpenCV", "Async.py", "MATLAB",
  "Figma", "SFML", "Pygame", "Node.js"
];
