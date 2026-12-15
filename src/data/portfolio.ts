// Image Assets
import pfpImage from '../assets/pfp_black_bg.png';

export interface PersonalInfo {
  name: string;
  legalName: string;
  role: string;
  intro: string;
  aliases: string[];
  university: string;
  graduation: string;
  location: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
  };
  bio: string;
  sports: string;
  food: string;
  resumes: {
    swe: string;
  };
}
import headshotAIImage from '../assets/headshot_ai.png';
import kosmosImage from '../assets/kosmos_launch.png';
import macroIqImage from '../assets/macroiq_logo.png';
import portfolioPreviewImage from '../assets/portfolio_preview.png';
import tanshaPreviewImage from '../assets/tansha_preview.png';
import craftedByDnaPreviewImage from '../assets/craftedbydna_preview.png';
import pricebookPreviewImage from '../assets/pricebook_preview.png';

export const PERSONAL_INFO: PersonalInfo = {
  name: "Jacob J. Mungai",
  legalName: "Yakub J. Mungai",
  role: "Software Engineer (AI-native)",
  intro: "UF Computer Science grad (Dec 2025) building AI-native apps for real clients. I write the spec, review and test the code, and ship it. Looking for new-grad software engineering, AI engineering and forward deployed roles.",
  aliases: ["Yakub Joseph Mungai", "Jacob Joseph Mungai", "Jacob JJ Mungai"],
  university: "University of Florida",
  graduation: "Fall 2025",
  location: "Houston, TX",
  email: "yakubmungai@gmail.com",
  links: {
    github: "https://github.com/yakubmungai",
    linkedin: "https://www.linkedin.com/in/yakubjmungai/",
  },
  bio: `I'm originally from Tanzania and came to the U.S. as a UWC Davis Scholar at the University of Florida. Making that move on my own taught me that "luck" mostly comes from showing up every day with curiosity and grit, so I'd rather build the moment than wait for it. Right now I'm also researching how fintechs in Tanzania verify customers and businesses.`,
  sports: `Outside of the professional grind, I'm a big sports fan. Whether I'm analyzing the strategy of a UFC card, watching the NBA, or competing in NBA2K, I'm drawn to the discipline it takes to win.`,
  food: `I'm also a self-proclaimed foodie with a very specific weakness: if there's a ribeye or lobster mac and cheese on the menu, I'm there.`,
  resumes: {
    swe: "/resumes/Yakub_Mungai_2026_SWE_Resume.pdf"
  }
};

export const PROJECTS = [
  {
    id: 1,
    title: "HeadshotAI",
    category: "AI & Computer Vision",
    description: "An AI-powered Discord bot that transforms casual photos into polished professional headshots. Integrates Google Gemini AI to apply DSLR-quality lighting and enhance image clarity asynchronously.",
    image: headshotAIImage,
    href: "https://github.com/yakubmungai/Discord-Headshot-Bot",
    size: "small",
    hidden: true
  },
  {
    id: 2,
    title: "Project KOSMOS",
    category: "Multi-Agent AI · Capstone",
    description: "UF senior capstone. I owned the audit agent in a four-agent LLM system that flew a simulated launch, Mun transfer and Mun landing, judging each attempt and deciding whether to retry or save the skill.",
    image: kosmosImage,
    href: "https://github.com/cjohnson74/KOSMOS",
    size: "small"
  },
  {
    id: 3,
    title: "Macro iQ",
    category: "Mobile AI · Founding Engineer",
    description: "Founding product engineer on a pre-launch AI nutrition app for iOS. Rebuilt the React Native app and Express API with AI coding agents, and replaced LLM-guessed targets with a deterministic Mifflin–St Jeor engine.",
    image: macroIqImage,
    // Private repo: no public link until macroiq.app / the App Store listing is live.
    href: undefined,
    size: "small"
  },
  {
    id: 7,
    title: "Price-book automation",
    category: "Python · Paid Client Work",
    description: "Python tool for a closet-design franchise that turns a 99-page price-book PDF into an editable Excel workbook, then writes new prices back into the PDF for 50 salespeople.",
    image: pricebookPreviewImage,
    // Private client repo.
    href: undefined,
    size: "small"
  },
];

export const WEB_SHOWCASE = [
  {
    id: 6,
    title: "Crafted by DNA",
    category: "Client Portfolio",
    description: "Portfolio site for a creative director and filmmaker, built around full-screen video and smooth page animations. Paid client work.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    href: "https://craftedbydna.com",
    isLive: true,
    image: craftedByDnaPreviewImage
  },
  {
    id: 5,
    title: "Tanzania Sharing Association",
    category: "Nonprofit · Paid Client Work",
    description: "Bilingual (English/Swahili) site for a 136-member Houston nonprofit. Online forms go straight to admins, cutting turnaround from weeks to instant across 50+ submissions. Member portal built and awaiting board launch.",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    href: "https://tansha.org",
    isLive: true,
    image: tanshaPreviewImage
  },
  {
    id: 4,
    title: "This portfolio",
    category: "Web Engineering",
    description: "The site you're on: React 19, Three.js and Tailwind, with an interactive 3D background and an English/Swahili toggle.",
    tags: ["React", "Three.js", "Tailwind"],
    image: portfolioPreviewImage
  },
];

export const SKILLS = [
  "Python", "TypeScript", "JavaScript", "SQL",
  "C++", "React Native", "Next.js", "Node.js",
  "PostgreSQL", "MongoDB", "LangChain", "LLM APIs",
  "Tailwind", "Git", "pytest", "Vercel"
];
