import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, type WorkItem } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../lib/utils';
import { AI_WORK, ALL_WORK, STATUS_COLOR, WEB_WORK } from '../apps';
import { tint } from '../flags';
import { useWindows } from '../WindowManager';
import { useWorkCopy } from '../work-copy';

type Filter = 'all' | 'ai' | 'web';

const LISTS: Record<Filter, WorkItem[]> = { all: ALL_WORK, ai: AI_WORK, web: WEB_WORK };

export function WorkTile({ item, size = 28 }: { item: WorkItem; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-[7px] border font-os-mono text-[10px] font-medium"
      style={{
        width: size,
        height: size,
        backgroundColor: tint(item.hue, 0.14),
        borderColor: tint(item.hue, 0.5),
        color: item.hue,
      }}
    >
      {item.title.replace(/^Project /, '').slice(0, 2)}
    </span>
  );
}

export function StatusDot({ status }: { status: WorkItem['status'] }) {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-1.5 font-os-mono text-[11px] uppercase tracking-wide" style={{ color: STATUS_COLOR[status] }}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: STATUS_COLOR[status] }} />
      {t(`os.status_label.${status}`)}
    </span>
  );
}

export function WorkApp() {
  const { t } = useLanguage();
  const { openProject, previewSlug } = useWindows();
  const copyOf = useWorkCopy();
  const [filter, setFilter] = useState<Filter>('all');
  const items = LISTS[filter];

  const side: { id: Filter; label: string }[] = [
    { id: 'all', label: t('os.work.all') },
    { id: 'ai', label: t('os.work.ai') },
    { id: 'web', label: t('os.work.web') },
  ];

  return (
    <div className="grid h-full min-h-0 grid-cols-[150px_minmax(0,1fr)] xl:grid-cols-[168px_minmax(0,1fr)]">
      <nav aria-label={t('os.apps.work')} className="flex flex-col gap-0.5 border-r border-white/[0.06] p-2.5 text-[13px]">
        <span className="px-2 pb-1 pt-1 text-[11px] text-os-subtle">{t('os.work.favorites')}</span>
        {side.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={filter === s.id}
            onClick={() => setFilter(s.id)}
            className={cn(
              'flex h-8 items-center justify-between rounded-md px-2 text-left transition-colors',
              filter === s.id ? 'bg-white/[0.07] text-os-ink' : 'text-os-muted hover:bg-white/[0.04] hover:text-os-ink'
            )}
          >
            {s.label}
            <span className="font-os-mono text-[10px] text-os-subtle">{LISTS[s.id].length}</span>
          </button>
        ))}
        <span className="px-2 pb-1 pt-4 text-[11px] text-os-subtle">{t('os.work.elsewhere')}</span>
        <a
          href={PERSONAL_INFO.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8 items-center gap-1 rounded-md px-2 text-os-muted transition-colors hover:bg-white/[0.04] hover:text-os-ink"
        >
          GitHub <ArrowUpRight size={13} aria-hidden="true" />
        </a>
        <Link
          to="/studio"
          className="flex h-8 items-center gap-1 rounded-md px-2 text-os-muted transition-colors hover:bg-white/[0.04] hover:text-os-ink"
        >
          {t('os.menu.studio')} <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </nav>

      <div className="min-w-0">
        <div className="sticky top-0 z-10 grid grid-cols-[minmax(0,1fr)_96px] gap-3 border-b border-white/[0.06] bg-os-window/95 px-4 py-2 text-[11px] text-os-subtle backdrop-blur xl:grid-cols-[minmax(0,1fr)_150px_96px]">
          <span>{t('os.work.name')}</span>
          <span className="hidden xl:block">{t('os.work.kind')}</span>
          <span>{t('os.work.status')}</span>
        </div>
        <ul>
          {items.map((item) => {
            const selected = previewSlug === item.slug;
            const copy = copyOf(item);
            return (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => openProject(item.slug)}
                  aria-current={selected || undefined}
                  className="grid w-full grid-cols-[minmax(0,1fr)_96px] items-center gap-3 border-b border-white/[0.04] px-4 py-3 text-left transition-colors hover:bg-white/[0.035] xl:grid-cols-[minmax(0,1fr)_150px_96px]"
                  style={selected ? { backgroundColor: tint(item.hue, 0.1) } : undefined}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <WorkTile item={item} />
                    <span className="min-w-0">
                      <span className="block truncate text-[14.5px] font-medium text-os-ink">{item.title}</span>
                      <span className="block truncate text-[12px] text-os-subtle">{copy.blurb}</span>
                    </span>
                  </span>
                  <span className="hidden truncate text-[12.5px] text-os-muted xl:block">{copy.category}</span>
                  <StatusDot status={item.status} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
