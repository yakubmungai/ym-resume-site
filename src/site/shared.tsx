import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';

/** One column width and gutter, shared by the home page and the studio. */
export const WRAP = 'mx-auto w-full max-w-[1240px] px-5 sm:px-10';

export function LanguageButton({ className }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <button
      type="button"
      lang={language === 'en' ? 'sw' : 'en'}
      onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
      className={cn('min-h-11 cursor-pointer underline-offset-4 hover:underline', className)}
    >
      {t('home.other_lang')}
    </button>
  );
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
