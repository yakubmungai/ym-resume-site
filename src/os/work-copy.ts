import { useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import type { WorkItem } from '../data/portfolio';

export interface WorkCopy {
  category: string;
  blurb: string;
  description: string;
}

type ProjectCopy = Record<string, Partial<WorkCopy>>;

/**
 * Localized copy for a work item. Display text lives in translations.ts
 * (os.projects.<slug>); portfolio.ts keeps an English fallback for items
 * without an entry, so a missing key never renders as a raw path.
 */
export function useWorkCopy() {
  const { language } = useLanguage();
  return useCallback(
    (item: WorkItem): WorkCopy => {
      const entry = (translations[language].os.projects as ProjectCopy)[item.slug] ?? {};
      return {
        category: entry.category ?? item.category,
        blurb: entry.blurb ?? item.blurb,
        description: entry.description ?? item.description,
      };
    },
    [language]
  );
}
