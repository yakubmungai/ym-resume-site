import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtSign, FileText, FolderOpen, Rows3 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { ALL_WORK, findWork } from './apps';
import { EASE } from './flags';
import { LanguageSwitch } from './MenuBar';
import { ReadmeApp } from './apps/ReadmeApp';
import { ContactApp } from './apps/ContactApp';
import { PreviewApp } from './apps/PreviewApp';
import { RouteLegend } from './apps/OriginApp';
import { StatusDot, WorkTile } from './apps/WorkApp';
import { useWorkCopy } from './work-copy';

const Globe = lazy(() => import('./globe/Globe'));

function Card({ id, label, children, className }: { id?: string; label: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-label={label} className={`scroll-mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111]/[0.92] ${className ?? ''}`}>
      <p className="px-5 pt-4 font-os-mono text-[11px] text-os-subtle" aria-hidden="true">
        {label}
      </p>
      {children}
    </section>
  );
}

function Sheet({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div key="sheet" className="fixed inset-0 z-[1500]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/60" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            drag={reduce ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 600) onClose();
            }}
            initial={reduce ? { opacity: 0 } : { y: '100%' }}
            animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: '100%' }}
            transition={{ duration: 0.42, ease: EASE }}
            className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-3xl border-t border-white/10 bg-[#111] pb-[env(safe-area-inset-bottom)]"
          >
            <div className="sticky top-0 z-10 flex justify-center bg-[#111] pb-1 pt-3" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-white/20" />
            </div>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function MobileHome({ setSimpleView }: { setSimpleView: (s: boolean) => void }) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [project, setProject] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const copyOf = useWorkCopy();

  // Deep links: ?open=<slug> opens the project sheet; #section scrolls.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('open');
    if (slug && findWork(slug)) setProject(slug.toLowerCase());
    const hash = window.location.hash.replace('#', '');
    const map: Record<string, string> = { work: 'm-work', projects: 'm-work', web: 'm-work', about: 'm-about', hero: 'm-readme', contact: 'm-contact' };
    if (map[hash]) document.getElementById(map[hash])?.scrollIntoView();
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  return (
    <div className="os-root os-dotgrid min-h-[100dvh] px-4 pb-32 pt-4">
      <header className="mb-3 flex items-center justify-between">
        <span className="text-[14px] font-semibold text-os-ink">◆ jacob/os</span>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => setSimpleView(true)}
            aria-label={t('os.menu.simple')}
            className="grid h-8 w-8 place-items-center rounded-md border border-white/10 text-os-muted"
          >
            <Rows3 size={15} aria-hidden="true" />
          </button>
        </div>
      </header>

      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black px-3 py-1.5 text-[12px] text-os-ink">
        <span className="h-2 w-2 rounded-full bg-os-live" aria-hidden="true" />
        {t('os.status')}
      </p>

      <div className="flex flex-col gap-3">
        <Card id="m-readme" label={t('os.apps.readme')}>
          <ReadmeApp />
        </Card>

        <Card id="m-work" label={t('os.apps.work')}>
          <ul className="mt-2">
            {ALL_WORK.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => setProject(item.slug)}
                  className="flex min-h-16 w-full items-center gap-3 border-t border-white/[0.05] px-5 py-3 text-left"
                >
                  <WorkTile item={item} size={32} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-medium text-os-ink">{item.title}</span>
                    <span className="block truncate text-[12px] text-os-subtle">{copyOf(item).blurb}</span>
                  </span>
                  <StatusDot status={item.status} />
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <Card id="m-origin" label={t('os.apps.origin')}>
          <div className="relative h-64" role="img" aria-label={`${t('os.origin.from')} → ${t('os.origin.to')}`}>
            <Suspense fallback={null}>
              <Globe variant="card" />
            </Suspense>
          </div>
          <div className="px-5 pb-4">
            <RouteLegend />
          </div>
        </Card>

        <Card id="m-about" label={t('os.simple.about')}>
          <div className="flex flex-col gap-3 px-5 pb-5 pt-2 text-[14px] leading-relaxed text-os-muted">
            <p>{t('about.bio_1')}</p>
            <p>{t('about.bio_2')}</p>
          </div>
        </Card>

        <Card id="m-contact" label={t('os.apps.contact')}>
          <ContactApp />
        </Card>
      </div>

      <nav
        aria-label="Dock"
        className="fixed inset-x-4 bottom-4 z-[900] flex justify-around rounded-[22px] border border-white/[0.09] bg-[#141416]/90 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        {[
          { label: t('os.apps.work'), icon: FolderOpen, onClick: () => scrollTo('m-work'), color: '#D4D4D8', bg: '#18181B' },
          { label: t('os.apps.resume'), icon: FileText, onClick: () => setResumeOpen(true), color: '#F97362', bg: 'rgba(249,115,98,0.13)' },
          { label: t('os.apps.contact'), icon: AtSign, onClick: () => scrollTo('m-contact'), color: '#4285F4', bg: 'rgba(66,133,244,0.13)' },
        ].map((d) => (
          <button
            key={d.label}
            type="button"
            aria-label={d.label}
            onClick={d.onClick}
            className="grid h-12 w-12 place-items-center rounded-[13px] border border-white/[0.09]"
            style={{ color: d.color, backgroundColor: d.bg }}
          >
            <d.icon size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        ))}
        <Link
          to="/studio"
          aria-label={t('os.menu.studio')}
          className="grid h-12 w-12 place-items-center rounded-[13px] border border-white/[0.09] font-os-mono text-[14px] font-semibold"
          style={{ color: '#8B7CF6', backgroundColor: 'rgba(139,124,246,0.13)' }}
        >
          j.
        </Link>
      </nav>

      <Sheet open={project !== null} onClose={() => setProject(null)} label={findWork(project)?.title ?? ''}>
        <PreviewApp slug={project} />
      </Sheet>

      <Sheet open={resumeOpen} onClose={() => setResumeOpen(false)} label={t('os.apps.resume')}>
        <div className="flex flex-col gap-2 p-5">
          <a href={PERSONAL_INFO.resumes.swe} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center rounded-xl bg-os-ink px-4 text-[14px] font-medium text-black">
            {t('os.menu.resume_swe')}
          </a>
          <a href={PERSONAL_INFO.resumes.ba} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center rounded-xl border border-white/[0.14] px-4 text-[14px] text-os-ink">
            {t('os.menu.resume_ba')}
          </a>
        </div>
      </Sheet>
    </div>
  );
}
