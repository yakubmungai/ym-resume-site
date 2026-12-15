import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { findWork } from '../apps';
import { tint } from '../flags';
import { StatusDot } from './WorkApp';
import type { WorkItem } from '../../data/portfolio';
import { useWorkCopy } from '../work-copy';

export function ProjectLinks({ item }: { item: WorkItem }) {
  const { t } = useLanguage();
  const isRepo = item.href?.includes('github.com');
  if (!item.href) {
    return (
      <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-[13px] text-os-muted">
        <Lock size={14} aria-hidden="true" />
        {t('os.preview.private')}
      </span>
    );
  }
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 items-center gap-2 rounded-lg bg-os-ink px-4 text-[13px] font-medium text-black transition-colors hover:bg-white"
    >
      {isRepo ? <Github size={15} aria-hidden="true" /> : null}
      {isRepo ? t('os.preview.source') : t('os.preview.visit')}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function PreviewApp({ slug }: { slug: string | null }) {
  const { t } = useLanguage();
  const item = findWork(slug);
  const copyOf = useWorkCopy();

  if (!item) {
    return <p className="p-6 text-[13px] text-os-muted">{t('os.preview.empty')}</p>;
  }

  const copy = copyOf(item);

  return (
    <article className="flex min-h-full flex-col gap-4 p-5">
      <div
        className="overflow-hidden rounded-lg border bg-black"
        style={{ borderColor: tint(item.hue, 0.35), boxShadow: `0 0 40px ${tint(item.hue, 0.12)}` }}
      >
        <img src={item.image} alt={`${item.title} preview`} className="aspect-[2/1] w-full object-cover" loading="lazy" />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-os-ink">{item.title}</h3>
          <p className="text-[12.5px]" style={{ color: item.hue }}>
            {copy.category}
          </p>
        </div>
        <StatusDot status={item.status} />
      </div>
      <p className="text-[13.5px] leading-relaxed text-os-muted">{copy.description}</p>
      <div>
        <span className="sr-only">{t('os.preview.stack')}</span>
        <ul className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <li key={tag} className="rounded-md border border-white/10 px-2 py-0.5 font-os-mono text-[11px] text-os-muted">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto pt-1">
        <ProjectLinks item={item} />
      </div>
    </article>
  );
}
