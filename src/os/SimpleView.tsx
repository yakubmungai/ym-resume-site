import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { AI_WORK, WEB_WORK } from './apps';
import { LanguageSwitch } from './MenuBar';
import { StatusDot, WorkTile } from './apps/WorkApp';
import type { WorkItem } from '../data/portfolio';
import { useWorkCopy } from './work-copy';

function WorkEntry({ item }: { item: WorkItem }) {
  const { t } = useLanguage();
  const copy = useWorkCopy()(item);
  return (
    <li className="grid gap-3 border-t border-white/[0.07] py-6 sm:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex gap-4">
        <WorkTile item={item} size={36} />
        <div className="min-w-0">
          <h3 className="text-[17px] font-medium text-os-ink">{item.title}</h3>
          <p className="text-[13px] text-os-subtle">{copy.category}</p>
          <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-os-muted">{copy.description}</p>
          <p className="mt-2 font-os-mono text-[11.5px] text-os-subtle">{item.tags.join(' · ')}</p>
        </div>
      </div>
      <div className="flex items-start gap-4 sm:flex-col sm:items-end">
        <StatusDot status={item.status} />
        {item.href ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[13px] text-os-ink underline decoration-white/25 underline-offset-4 hover:decoration-white">
            {item.href.includes('github.com') ? t('os.preview.source') : t('os.preview.visit')}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="text-[13px] text-os-subtle">{t('os.preview.private')}</span>
        )}
      </div>
    </li>
  );
}

/** Plain single-column document: readable by ATS tools, printable, keyboard-simple. */
export function SimpleView({ onExit, canExit }: { onExit: () => void; canExit: boolean }) {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="os-root min-h-screen bg-[#0A0A0A] print:bg-white print:text-black">
      <div className="mx-auto max-w-[760px] px-6 py-10 sm:py-16">
        <div className="mb-12 flex items-center justify-between gap-4 print:hidden">
          <span className="text-[13px] font-semibold text-os-ink">◆ jacob/os</span>
          <div className="flex items-center gap-2">
            <LanguageSwitch />
            {canExit ? (
              <button
                type="button"
                onClick={onExit}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.14] px-3 text-[12.5px] text-os-ink hover:bg-white/[0.05]"
              >
                <Monitor size={14} aria-hidden="true" />
                {t('os.menu.desktop')}
              </button>
            ) : null}
          </div>
        </div>

        <header className="flex flex-col gap-4">
          <p className="inline-flex items-center gap-2 text-[13px] text-os-muted">
            <span className="h-2 w-2 rounded-full bg-os-live" aria-hidden="true" />
            {t('os.status')} · {t('os.location')}
          </p>
          <h1 className="text-[clamp(2.4rem,7vw,3.6rem)] font-semibold leading-none tracking-[-0.045em] text-os-ink">{PERSONAL_INFO.name}</h1>
          <p className="text-[18px] text-os-ink/90">
            {t('os.readme.role')}. {t('os.readme.tagline')}
          </p>
          <p className="font-os-mono text-[12px] text-os-subtle">
            {[t('os.readme.chip_school'), t('os.readme.chip_scholar'), t('os.readme.chip_route'), t('os.readme.chip_stack')].join('  ·  ')}
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <a href={PERSONAL_INFO.resumes.swe} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-lg bg-os-ink px-4 text-[13px] font-medium text-black hover:bg-white">
              {t('os.readme.resume_swe')}
            </a>
            <a href={PERSONAL_INFO.resumes.ba} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center rounded-lg border border-white/[0.14] px-4 text-[13px] text-os-ink hover:bg-white/[0.05]">
              {t('os.readme.resume_ba')}
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-flex h-10 items-center rounded-lg border border-white/[0.14] px-4 text-[13px] text-os-ink hover:bg-white/[0.05]">
              {t('os.readme.email')}
            </a>
          </div>
        </header>

        <section aria-labelledby="simple-work" className="mt-16">
          <h2 id="simple-work" className="mb-2 font-os-mono text-[12px] uppercase tracking-wider text-os-subtle">
            {t('os.simple.work')}
          </h2>
          <ul>
            {AI_WORK.map((item) => (
              <WorkEntry key={item.slug} item={item} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="simple-web" className="mt-12">
          <h2 id="simple-web" className="mb-2 font-os-mono text-[12px] uppercase tracking-wider text-os-subtle">
            {t('os.simple.web')}
          </h2>
          <ul>
            {WEB_WORK.map((item) => (
              <WorkEntry key={item.slug} item={item} />
            ))}
          </ul>
          <Link to="/studio" className="mt-2 inline-flex items-center gap-1 text-[13px] text-os-muted hover:text-os-ink">
            {t('os.menu.studio')} <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </section>

        <section aria-labelledby="simple-about" className="mt-16 border-t border-white/[0.07] pt-8">
          <h2 id="simple-about" className="mb-4 font-os-mono text-[12px] uppercase tracking-wider text-os-subtle">
            {t('os.simple.about')}
          </h2>
          <div className="flex max-w-[62ch] flex-col gap-4 text-[15px] leading-relaxed text-os-muted">
            <p>{t('about.bio_1')}</p>
            <p>{t('about.bio_2')}</p>
            <p>{t('about.bio_3')}</p>
          </div>
        </section>

        <section aria-labelledby="simple-contact" className="mt-16 border-t border-white/[0.07] pt-8">
          <h2 id="simple-contact" className="mb-4 font-os-mono text-[12px] uppercase tracking-wider text-os-subtle">
            {t('os.simple.contact')}
          </h2>
          <ul className="flex flex-col gap-2 text-[15px]">
            <li>
              <a className="text-os-ink underline decoration-white/25 underline-offset-4 hover:decoration-white" href={`mailto:${PERSONAL_INFO.email}`}>
                {PERSONAL_INFO.email}
              </a>
            </li>
            <li>
              <a className="text-os-ink underline decoration-white/25 underline-offset-4 hover:decoration-white" href={PERSONAL_INFO.links.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/yakubjmungai
              </a>
            </li>
            <li>
              <a className="text-os-ink underline decoration-white/25 underline-offset-4 hover:decoration-white" href={PERSONAL_INFO.links.github} target="_blank" rel="noopener noreferrer">
                github.com/yakubmungai
              </a>
            </li>
          </ul>
        </section>

        <footer className="mt-20 font-os-mono text-[11px] text-os-subtle">© {new Date().getFullYear()} {PERSONAL_INFO.name}</footer>
      </div>
    </div>
  );
}
