import { ArrowDownToLine, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import pfpImage from '../../assets/pfp_black_bg.png';

export function ReadmeApp() {
  const { t } = useLanguage();
  const chips = [t('os.readme.chip_school'), t('os.readme.chip_scholar'), t('os.readme.chip_route'), t('os.readme.chip_stack')];

  return (
    <div className="flex min-h-full flex-col gap-3.5 p-6 xl:px-7">
      <div className="flex items-center gap-4">
        <img
          src={pfpImage}
          alt=""
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-full border border-white/10 bg-black object-cover object-top"
        />
        <div className="min-w-0">
          <h1 className="text-[clamp(2rem,3.4vw,3.25rem)] font-semibold leading-[1] tracking-[-0.045em] text-os-ink">
            {PERSONAL_INFO.name}
          </h1>
          <p className="mt-1.5 font-os-mono text-[12px] text-os-muted">{t('os.readme.role')}</p>
        </div>
      </div>

      <p className="text-[16.5px] leading-snug tracking-[-0.01em] text-os-ink/90">{t('os.readme.tagline')}</p>

      <ul className="flex flex-wrap gap-2" aria-label="Highlights">
        {chips.map((chip) => (
          <li key={chip} className="rounded-md border border-white/10 px-2.5 py-1 font-os-mono text-[11px] text-os-muted">
            {chip}
          </li>
        ))}
      </ul>

      <p className="max-w-[60ch] text-[13.5px] leading-relaxed text-os-muted">{t('os.readme.bio')}</p>

      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        <a
          href={PERSONAL_INFO.resumes.swe}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-os-ink px-4 text-[13px] font-medium text-black transition-colors hover:bg-white"
        >
          <ArrowDownToLine size={15} aria-hidden="true" />
          {t('os.readme.resume_swe')}
        </a>
        <a
          href={PERSONAL_INFO.resumes.ba}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-lg border border-white/[0.14] px-4 text-[13px] text-os-ink transition-colors hover:border-white/30 hover:bg-white/[0.04]"
        >
          {t('os.readme.resume_ba')}
        </a>
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.14] px-4 text-[13px] text-os-ink transition-colors hover:border-white/30 hover:bg-white/[0.04]"
        >
          <Mail size={15} aria-hidden="true" />
          {t('os.readme.email')}
        </a>
      </div>
    </div>
  );
}
