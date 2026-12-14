import { lazy, Suspense } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const Globe = lazy(() => import('../globe/Globe'));

export const FROM_HUE = '#F5A524';
export const VIA_HUE = '#EDEDED';
export const TO_HUE = '#4285F4';

export function RouteLegend() {
  const { t } = useLanguage();
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-os-mono text-[11px] text-os-muted">
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: FROM_HUE }} />
        {t('os.origin.from')}
      </span>
      <span aria-hidden="true" className="text-os-subtle">→</span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: VIA_HUE }} />
        {t('os.origin.via')}
      </span>
      <span aria-hidden="true" className="text-os-subtle">→</span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: TO_HUE }} />
        {t('os.origin.to')}
      </span>
    </p>
  );
}

export function OriginApp({ active }: { active: boolean }) {
  const { t } = useLanguage();
  return (
    <div className="relative h-full min-h-[180px]">
      <div className="absolute inset-0" role="img" aria-label={`${t('os.origin.from')} → ${t('os.origin.via')} → ${t('os.origin.to')}`}>
        <Suspense fallback={null}>
          <Globe variant="window" active={active} />
        </Suspense>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-os-window via-os-window/70 to-transparent px-3 pb-2.5 pt-8">
        <RouteLegend />
        <span className="hidden font-os-mono text-[10px] text-os-subtle sm:inline">{t('os.origin.hint')}</span>
      </div>
    </div>
  );
}
