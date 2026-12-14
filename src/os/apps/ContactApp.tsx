import { ArrowUpRight, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { useOsOptional } from '../os-context';

export function ContactApp() {
  const { t } = useLanguage();
  const { notify } = useOsOptional();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      notify({ title: t('os.contact.copied'), status: 'success' });
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const rows = [
    { label: t('os.contact.linkedin'), value: '/in/yakubjmungai', href: PERSONAL_INFO.links.linkedin },
    { label: t('os.contact.github'), value: '@yakubmungai', href: PERSONAL_INFO.links.github },
  ];

  return (
    <div className="flex flex-col px-3 py-2 text-[13px]">
      <div className="flex items-center gap-2 border-b border-white/[0.05] py-1">
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="flex min-h-10 min-w-0 flex-1 items-center justify-between gap-3 rounded-md px-2 transition-colors hover:bg-white/[0.04]"
        >
          <span className="text-os-ink">{t('os.contact.email')}</span>
          <span className="truncate text-os-subtle">{PERSONAL_INFO.email}</span>
        </a>
        <button
          type="button"
          onClick={copy}
          aria-label={t('os.contact.copy')}
          title={t('os.contact.copy')}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-md text-os-muted transition-colors hover:bg-white/[0.06] hover:text-os-ink"
        >
          <Copy size={15} aria-hidden="true" />
        </button>
      </div>
      {rows.map((row) => (
        <a
          key={row.label}
          href={row.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-between gap-3 rounded-md border-b border-white/[0.05] px-2 transition-colors last:border-0 hover:bg-white/[0.04]"
        >
          <span className="text-os-ink">{row.label}</span>
          <span className="flex items-center gap-1 truncate text-os-subtle">
            {row.value} <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </a>
      ))}
    </div>
  );
}
