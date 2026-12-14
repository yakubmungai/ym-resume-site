import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../lib/utils';

type Which = 'swe' | 'ba';

export function ResumeApp() {
  const { t } = useLanguage();
  const [which, setWhich] = useState<Which>('swe');
  const src = PERSONAL_INFO.resumes[which];

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.06] px-3 py-2">
        <div role="tablist" aria-label={t('os.apps.resume')} className="flex rounded-lg border border-white/10 p-0.5">
          {(['swe', 'ba'] as Which[]).map((w) => (
            <button
              key={w}
              type="button"
              role="tab"
              aria-selected={which === w}
              onClick={() => setWhich(w)}
              className={cn(
                'h-8 rounded-md px-3 text-[12.5px] transition-colors',
                which === w ? 'bg-white/[0.09] text-os-ink' : 'text-os-muted hover:text-os-ink'
              )}
            >
              {t(`os.resume.${w}`)}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <a
            href={src}
            download
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-os-ink px-3 text-[12.5px] font-medium text-black hover:bg-white"
          >
            <ArrowDownToLine size={14} aria-hidden="true" />
            {t('os.resume.download')}
          </a>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.14] px-3 text-[12.5px] text-os-ink hover:bg-white/[0.04]"
          >
            {t('os.resume.open_tab')}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
      <iframe key={src} src={`${src}#view=FitH`} title={t('os.resume.frame_title')} className="min-h-0 w-full flex-1 bg-[#1c1c1f]" />
    </div>
  );
}
