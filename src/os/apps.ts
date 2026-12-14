import { AtSign, Eye, FileText, FolderOpen, Globe2, SquareTerminal, BookText, type LucideIcon } from 'lucide-react';
import { PROJECTS, WEB_SHOWCASE, type WorkItem } from '../data/portfolio';

export type AppId = 'readme' | 'work' | 'terminal' | 'resume' | 'contact' | 'origin' | 'preview';

export interface AppDef {
  /** i18n key for the window title. */
  titleKey: string;
  /** Signature color (see --color-app-* in index.css). */
  hue: string;
  icon: LucideIcon;
  /** Smallest size the window can be resized to. */
  min: { w: number; h: number };
}

export const SYSTEM_HUE = '#4285F4';
export const NEUTRAL_HUE = '#EDEDED';

export const APPS: Record<AppId, AppDef> = {
  readme: { titleKey: 'os.apps.readme', hue: SYSTEM_HUE, icon: BookText, min: { w: 360, h: 260 } },
  work: { titleKey: 'os.apps.work', hue: NEUTRAL_HUE, icon: FolderOpen, min: { w: 440, h: 260 } },
  terminal: { titleKey: 'os.apps.terminal', hue: '#3DD68C', icon: SquareTerminal, min: { w: 360, h: 200 } },
  resume: { titleKey: 'os.apps.resume', hue: '#F97362', icon: FileText, min: { w: 420, h: 360 } },
  contact: { titleKey: 'os.apps.contact', hue: SYSTEM_HUE, icon: AtSign, min: { w: 300, h: 200 } },
  origin: { titleKey: 'os.apps.origin', hue: '#F5A524', icon: Globe2, min: { w: 280, h: 220 } },
  preview: { titleKey: 'os.apps.preview', hue: NEUTRAL_HUE, icon: Eye, min: { w: 360, h: 320 } },
};

export const APP_ORDER: AppId[] = ['readme', 'work', 'terminal', 'origin', 'resume', 'contact', 'preview'];

/** Everything shown in ~/work: projects first, then live web builds. */
export const ALL_WORK: WorkItem[] = [...PROJECTS.filter((p) => !p.hidden), ...WEB_SHOWCASE];
export const AI_WORK: WorkItem[] = PROJECTS.filter((p) => !p.hidden);
export const WEB_WORK: WorkItem[] = WEB_SHOWCASE;

export function findWork(slug: string | null | undefined): WorkItem | undefined {
  if (!slug) return undefined;
  const key = slug.toLowerCase();
  return ALL_WORK.find((w) => w.slug === key || w.title.toLowerCase() === key);
}

export const STATUS_COLOR: Record<WorkItem['status'], string> = {
  live: '#3DD68C',
  'in-build': '#4285F4',
  research: '#A1A1A1',
};
