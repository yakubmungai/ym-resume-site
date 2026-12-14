import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { PERSONAL_INFO, PROJECTS, WEB_SHOWCASE, type WorkItem } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useWorkCopy } from '../os/work-copy';
import { cn } from '../lib/utils';
import routeMap from '../assets/route_map.svg';
import { LanguageButton, useDocumentTitle, WRAP } from './shared';

const ORDER = ['macroiq', 'kosmos', 'dna', 'tansha', 'jacob-os'];
const WORK = [...PROJECTS, ...WEB_SHOWCASE]
  .filter((item) => !item.hidden && ORDER.includes(item.slug))
  .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

const COLUMNS = 'grid gap-x-6 gap-y-1 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)_minmax(0,220px)_minmax(0,170px)]';
const LINK = 'text-paper-ink underline decoration-signal underline-offset-4 hover:text-signal';

function WorkLink({ item }: { item: WorkItem }) {
  const { t } = useLanguage();
  if (item.slug === 'jacob-os') {
    return (
      <Link to="/os" className={LINK}>
        {t('home.open_desktop')}
      </Link>
    );
  }
  if (!item.href) return <span>{t(`os.status_label.${item.status}`)}</span>;
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {item.href.includes('github.com') ? t('os.menu.github') : t('home.live_site')}
    </a>
  );
}

function WorkRow({ item }: { item: WorkItem }) {
  const { t } = useLanguage();
  const copy = useWorkCopy()(item);
  const [open, setOpen] = useState(false);
  const panel = `work-${item.slug}`;

  return (
    <li className="border-t border-paper-line last:border-b">
      <div className={cn(COLUMNS, 'items-baseline py-4')}>
        <h3 className="text-[19px] font-bold">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panel}
            onClick={() => setOpen((v) => !v)}
            className="group min-h-11 cursor-pointer text-left hover:text-signal"
          >
            {item.slug === 'tansha' ? 'Tansha' : item.title}
            <svg
              viewBox="0 0 12 12"
              aria-hidden="true"
              className={cn('ml-2 inline size-3 text-paper-muted group-hover:text-signal print:hidden', open && 'rotate-180')}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M2 4l4 4 4-4" />
            </svg>
          </button>
        </h3>
        <p>{copy.blurb}</p>
        <p className="text-paper-muted max-md:text-sm">{item.tags.slice(0, 3).join(', ')}</p>
        <p className="max-md:text-sm">
          <WorkLink item={item} />
        </p>
      </div>
      <div id={panel} hidden={!open} className="grid gap-6 pb-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:pl-[264px]">
        {open ? (
          <img src={item.image} alt="" loading="lazy" className={cn('aspect-[16/10] w-full rounded-md border border-paper-line object-cover', item.slug !== 'macroiq' && item.slug !== 'kosmos' && 'object-top')} />
        ) : null}
        <div className="flex flex-col items-start gap-3">
          <p className="max-w-[60ch] text-paper-muted">{copy.description}</p>
          <p className="text-sm font-medium">
            {t(`os.status_label.${item.status}`)} · {item.tags.join(', ')}
          </p>
        </div>
      </div>
    </li>
  );
}

function CopyEmailButton() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: hand the address to the mail app instead.
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="min-h-12 cursor-pointer rounded-md border border-paper-ink px-4 hover:bg-paper-ink hover:text-white">
      <span aria-live="polite">{copied ? t('home.copied') : t('home.copy')}</span>
    </button>
  );
}

export function HomePage() {
  const { t } = useLanguage();
  const { search, hash } = useLocation();
  useDocumentTitle('Jacob J. Mungai · Software Engineer');

  // The section a hash points at doesn't exist until React renders it.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  // Project deep links belong to the desktop.
  if (new URLSearchParams(search).has('open')) return <Navigate to={`/os${search}${hash}`} replace />;

  return (
    <div className="site min-h-screen bg-white font-site text-base leading-[1.55] text-paper-ink">
      <header className={cn(WRAP, 'flex min-h-[72px] flex-wrap items-center justify-between gap-x-6 text-[15px] font-medium')}>
        <p>{t('home.nav_intro')}</p>
        <nav aria-label={t('home.nav_label')} className="flex items-center gap-x-7 print:hidden">
          <a href="#work" className="py-2.5 underline-offset-4 hover:underline">{t('home.nav_work')}</a>
          <a href="#path" className="py-2.5 underline-offset-4 hover:underline">{t('home.nav_path')}</a>
          <Link to="/studio" className="py-2.5 underline-offset-4 hover:underline">jacs.ai</Link>
          <LanguageButton />
        </nav>
      </header>

      <main>
        <div id="about" className={WRAP}>
          <h1 className="mt-6 text-[clamp(3.6rem,10.5vw,8.25rem)] font-extrabold leading-[0.92] tracking-[-0.045em] sm:mt-10">
            {PERSONAL_INFO.name}
          </h1>
          <div className="grid items-end gap-8 py-8 sm:py-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
            <div className="flex flex-col gap-3.5">
              <p className="text-[clamp(1.25rem,2vw,1.5rem)] font-medium leading-[1.35]">{t('home.tagline')}</p>
              <p className="text-paper-muted">{t('home.now')}</p>
            </div>
            <div id="contact" className="flex flex-col items-start gap-2 print:hidden">
              <div className="flex flex-wrap gap-2">
                <a href={PERSONAL_INFO.resumes.swe} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-md bg-paper-ink px-4 font-medium text-white hover:bg-signal">
                  {t('home.resume')}
                </a>
                <a href={PERSONAL_INFO.resumes.ba} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-md border border-paper-ink px-4 font-medium hover:bg-paper-ink hover:text-white">
                  {t('home.resume_ba')}
                </a>
                <CopyEmailButton />
              </div>
              <p className="flex flex-wrap gap-x-5 text-[15px]">
                <a href={PERSONAL_INFO.links.github} target="_blank" rel="noopener noreferrer" className={cn(LINK, 'py-2.5')}>GitHub</a>
                <a href={PERSONAL_INFO.links.linkedin} target="_blank" rel="noopener noreferrer" className={cn(LINK, 'py-2.5')}>LinkedIn</a>
              </p>
            </div>
            <p className="hidden print:block">{PERSONAL_INFO.email} · github.com/yakubmungai · linkedin.com/in/yakubjmungai</p>
          </div>
        </div>

        <figure className="bg-signal pb-6 pt-8 text-white sm:pt-10 print:hidden">
          <div className={cn(WRAP, 'grid items-end gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10 max-sm:px-0')}>
            <figcaption className="order-2 text-lg font-medium leading-[1.35] max-sm:px-5 md:order-1 md:pb-3 md:text-xl">
              {t('home.route_caption')}
            </figcaption>
            <img src={routeMap} alt={t('home.route_alt')} width="1800" height="1000" className="order-1 h-auto w-full md:order-2" />
          </div>
        </figure>

        <section id="work" aria-labelledby="work-h" className={cn(WRAP, 'pt-16 sm:pt-22')}>
          <h2 id="work-h" className="mb-4 text-[40px] font-extrabold tracking-[-0.03em]">{t('home.work')}</h2>
          <div aria-hidden="true" className={cn(COLUMNS, 'py-3 text-sm text-paper-muted max-md:hidden')}>
            <span>{t('home.col_project')}</span>
            <span>{t('home.col_does')}</span>
            <span>{t('home.col_stack')}</span>
            <span>{t('home.col_status')}</span>
          </div>
          <ul>
            {WORK.map((item) => (
              <WorkRow key={item.slug} item={item} />
            ))}
          </ul>
        </section>

        <section id="path" aria-labelledby="path-h" className={cn(WRAP, 'grid gap-6 py-16 sm:py-22 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12')}>
          <h2 id="path-h" className="text-[40px] font-extrabold tracking-[-0.03em]">{t('home.path')}</h2>
          <dl className="grid grid-cols-[104px_minmax(0,1fr)] gap-x-4 gap-y-4 text-[17px] sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-x-6 sm:text-lg">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="contents">
                <dt className="font-bold">{t(`home.path_${n}_k`)}</dt>
                <dd>{t(`home.path_${n}_v`)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="bg-paper-ink text-white print:hidden">
        <div className={cn(WRAP, 'flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-7 text-[15px]')}>
          <p>
            {t('home.footer_studio')}{' '}
            <Link to="/studio" className="underline underline-offset-4">{t('home.footer_studio_link')}</Link>
          </p>
          <p className="flex items-center gap-6">
            <Link to="/os" className="py-2.5 underline underline-offset-4">{t('home.desktop')}</Link>
            <LanguageButton />
            <span>© {new Date().getFullYear()}</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
