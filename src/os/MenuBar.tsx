import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Command } from 'lucide-react';
import { DynamicIsland, DynamicIslandView } from '../components/motion/dynamic-island';
import { PERSONAL_INFO } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';
import { AI_WORK, WEB_WORK } from './apps';
import { EASE, MENUBAR_H } from './flags';
import { useOs } from './os-context';
import { useWindows } from './WindowManager';

interface MenuItem {
  label: ReactNode;
  onSelect?: () => void;
  href?: string;
  hint?: string;
  divider?: boolean;
}

function Menu({
  label,
  items,
  openMenu,
  setOpenMenu,
  bold,
}: {
  label: string;
  items: MenuItem[];
  openMenu: string | null;
  setOpenMenu: (m: string | null) => void;
  bold?: boolean;
}) {
  const isOpen = openMenu === label;
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) listRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  }, [isOpen]);

  const onListKey = (e: React.KeyboardEvent) => {
    const nodes = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const i = nodes.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      nodes[(i + 1) % nodes.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      nodes[(i - 1 + nodes.length) % nodes.length]?.focus();
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      setOpenMenu(null);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setOpenMenu(isOpen ? null : label)}
        onPointerEnter={() => {
          if (openMenu && openMenu !== label) setOpenMenu(label);
        }}
        className={cn(
          'flex h-7 items-center rounded-md px-2.5 text-[13px] transition-colors',
          bold ? 'font-semibold text-os-ink' : 'text-os-muted hover:text-os-ink',
          isOpen && 'bg-white/[0.08] text-os-ink'
        )}
      >
        {label}
      </button>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            ref={listRef}
            role="menu"
            aria-label={label}
            onKeyDown={onListKey}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.1 } }}
            transition={{ duration: 0.18, ease: EASE }}
            style={{ transformOrigin: 'top left' }}
            className="absolute left-0 top-[calc(100%+6px)] z-[1000] min-w-[240px] rounded-xl border border-white/10 bg-[#141416]/95 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            {items.map((item, i) =>
              item.divider ? (
                <div key={`d${i}`} role="separator" className="my-1 h-px bg-white/[0.07]" />
              ) : item.href ? (
                <a
                  key={i}
                  role="menuitem"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpenMenu(null)}
                  className="flex h-8 items-center justify-between gap-6 rounded-md px-2.5 text-[13px] text-os-ink outline-none hover:bg-white/[0.07] focus:bg-white/[0.07]"
                >
                  {item.label}
                  <ArrowUpRight size={13} className="text-os-subtle" aria-hidden="true" />
                </a>
              ) : (
                <button
                  key={i}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    item.onSelect?.();
                    setOpenMenu(null);
                  }}
                  className="flex h-8 w-full items-center justify-between gap-6 rounded-md px-2.5 text-left text-[13px] text-os-ink outline-none hover:bg-white/[0.07] focus:bg-white/[0.07]"
                >
                  {item.label}
                  {item.hint ? <span className="font-os-mono text-[11px] text-os-subtle">{item.hint}</span> : null}
                </button>
              )
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function StatusIsland() {
  const { t } = useLanguage();
  const [view, setView] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!view) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setView(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setView(null);
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [view]);

  const links = [
    { label: t('os.menu.email'), value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
    { label: t('os.menu.linkedin'), value: '/in/yakubjmungai', href: PERSONAL_INFO.links.linkedin },
    { label: t('os.menu.github'), value: '@yakubmungai', href: PERSONAL_INFO.links.github },
    { label: t('os.apps.resume'), value: 'PDF', href: PERSONAL_INFO.resumes.swe },
  ];

  return (
    <div ref={ref} className="absolute left-1/2 top-[1px] z-[1001] -translate-x-1/2">
      <DynamicIsland
        view={view}
        className="border border-white/[0.12] bg-black text-os-ink shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
        compact={
          <button
            type="button"
            onClick={() => setView('contact')}
            aria-expanded={view === 'contact'}
            className="flex h-[22px] items-center gap-2 whitespace-nowrap text-[12px]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inset-0 animate-ping rounded-full bg-os-live opacity-50 motion-reduce:hidden" />
              <span className="relative h-2 w-2 rounded-full bg-os-live" />
            </span>
            <span className="font-medium">{t('os.status')}</span>
            <span className="hidden text-os-subtle min-[1400px]:inline">· {t('os.location')}</span>
          </button>
        }
      >
        <DynamicIslandView id="contact" className="px-2 py-2">
          <div className="w-[300px]">
            <div className="flex items-center gap-2 px-2.5 pb-2 pt-1 text-[12px]">
              <span className="h-2 w-2 rounded-full bg-os-live" aria-hidden="true" />
              <span className="font-medium">{t('os.status')}</span>
            </div>
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="flex h-9 items-center justify-between gap-4 rounded-lg px-2.5 text-[12.5px] transition-colors hover:bg-white/[0.07]"
              >
                <span>{l.label}</span>
                <span className="truncate text-os-subtle">{l.value}</span>
              </a>
            ))}
          </div>
        </DynamicIslandView>
      </DynamicIsland>
    </div>
  );
}

function Clock() {
  const { language } = useLanguage();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  const locale = language === 'sw' ? 'sw-TZ' : 'en-US';
  return (
    <time dateTime={now.toISOString()} className="hidden tabular-nums md:inline">
      {now.toLocaleDateString(locale, { weekday: 'short' })}{' '}
      {now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}
    </time>
  );
}

export function LanguageSwitch({ className }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div role="group" aria-label={t('os.menu.language')} className={cn('flex rounded-md border border-white/10 p-0.5', className)}>
      {(['en', 'sw'] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          aria-pressed={language === lang}
          onClick={() => setLanguage(lang)}
          className={cn(
            'h-6 rounded-[5px] px-2 font-os-mono text-[11px] uppercase transition-colors',
            language === lang ? 'bg-white/[0.1] text-os-ink' : 'text-os-subtle hover:text-os-ink'
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}

export function MenuBar() {
  const { t } = useLanguage();
  const { open, openProject } = useWindows();
  const { openPalette, setSimpleView, resetLayout, notify } = useOs();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, [openMenu]);

  const menus: { label: string; bold?: boolean; items: MenuItem[] }[] = [
    {
      label: t('os.menu.system'),
      bold: true,
      items: [
        { label: t('os.menu.about_site'), onSelect: () => openProject('jacob-os') },
        { divider: true, label: '' },
        { label: t('os.menu.search'), hint: '⌘K', onSelect: openPalette },
        { label: t('os.menu.reset'), onSelect: resetLayout },
        { label: t('os.menu.simple'), onSelect: () => setSimpleView(true) },
      ],
    },
    {
      label: t('os.menu.file'),
      items: [
        { label: t('os.menu.resume_swe'), onSelect: () => open('resume') },
        { label: t('os.menu.resume_ba'), href: PERSONAL_INFO.resumes.ba },
        { divider: true, label: '' },
        { label: t('os.apps.readme'), onSelect: () => open('readme') },
        { label: t('os.apps.terminal'), onSelect: () => open('terminal') },
        { label: t('os.apps.contact'), onSelect: () => open('contact') },
      ],
    },
    {
      label: t('os.menu.work'),
      items: [
        { label: t('os.apps.work'), onSelect: () => open('work') },
        { divider: true, label: '' },
        ...AI_WORK.map((w) => ({ label: w.title, onSelect: () => openProject(w.slug) })),
      ],
    },
    {
      label: t('os.menu.web'),
      items: [
        ...WEB_WORK.map((w) => ({ label: w.title, onSelect: () => openProject(w.slug) })),
        { divider: true, label: '' },
        { label: t('os.menu.studio'), onSelect: () => navigate('/studio') },
      ],
    },
    {
      label: t('os.menu.about'),
      items: [
        { label: t('os.apps.readme'), onSelect: () => open('readme') },
        { label: t('os.apps.origin'), onSelect: () => open('origin') },
        { divider: true, label: '' },
        { label: t('os.menu.linkedin'), href: PERSONAL_INFO.links.linkedin },
        { label: t('os.menu.github'), href: PERSONAL_INFO.links.github },
      ],
    },
    {
      label: t('os.menu.help'),
      items: [
        {
          label: t('os.menu.shortcuts'),
          onSelect: () => notify({ title: t('os.toast.shortcuts_t'), description: t('os.toast.shortcuts_d'), status: 'info', duration: 7000 }),
        },
        { label: t('os.menu.search'), hint: '⌘K', onSelect: openPalette },
      ],
    },
  ];

  return (
    <header
      ref={barRef}
      className="relative z-[1000] flex items-center justify-between border-b border-white/[0.06] bg-[#0A0A0A]/80 px-2 backdrop-blur-xl"
      style={{ height: MENUBAR_H }}
    >
      <nav aria-label="Menu" className="flex items-center">
        {menus.map((m) => (
          <Menu key={m.label} label={m.label} bold={m.bold} items={m.items} openMenu={openMenu} setOpenMenu={setOpenMenu} />
        ))}
      </nav>

      <StatusIsland />

      <div className="flex items-center gap-3 pr-2 font-os-mono text-[12px] text-os-muted">
        <button
          type="button"
          onClick={openPalette}
          className="flex h-7 items-center gap-1.5 rounded-md border border-white/10 px-2 text-[11px] transition-colors hover:border-white/25 hover:text-os-ink"
          aria-label={t('os.menu.search')}
        >
          <Command size={12} aria-hidden="true" />K
        </button>
        <LanguageSwitch />
        <Clock />
      </div>
    </header>
  );
}
