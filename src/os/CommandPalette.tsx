import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, Languages, LayoutGrid, Mail, RotateCcw, Rows3 } from 'lucide-react';
import { CommandPalette as ArcCommandPalette, type CommandItem } from '../components/arc/command-palette/command-palette';
import { PERSONAL_INFO } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { ALL_WORK, APPS, type AppId } from './apps';
import { useOs } from './os-context';
import { useWindows } from './WindowManager';
import { useWorkCopy } from './work-copy';

const PALETTE_APPS: AppId[] = ['readme', 'work', 'terminal', 'origin', 'resume', 'contact'];

function Swatch({ hue }: { hue: string }) {
  return <span className="block h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: hue }} />;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, language, setLanguage } = useLanguage();
  const { open: openApp, openProject } = useWindows();
  const { setSimpleView, resetLayout } = useOs();
  const navigate = useNavigate();
  const copyOf = useWorkCopy();

  const { items, actions } = useMemo(() => {
    const actions = new Map<string, () => void>();
    const items: CommandItem[] = [];

    PALETTE_APPS.forEach((id) => {
      const App = APPS[id].icon;
      items.push({ id: `app:${id}`, label: t(APPS[id].titleKey), group: t('os.palette.apps'), icon: <App size={16} /> });
      actions.set(`app:${id}`, () => openApp(id));
    });

    ALL_WORK.forEach((w) => {
      items.push({
        id: `work:${w.slug}`,
        label: w.title,
        description: copyOf(w).blurb,
        group: t('os.palette.work'),
        keywords: [w.slug, w.category, copyOf(w).category, ...w.tags],
        icon: <Swatch hue={w.hue} />,
      });
      actions.set(`work:${w.slug}`, () => openProject(w.slug));
    });

    const act = (id: string, label: string, icon: React.ReactNode, run: () => void, keywords: string[] = []) => {
      items.push({ id, label, group: t('os.palette.actions'), icon, keywords });
      actions.set(id, run);
    };
    act('resume-swe', t('os.menu.resume_swe'), <FileText size={16} />, () => window.open(PERSONAL_INFO.resumes.swe, '_blank', 'noopener'), ['cv', 'resume', 'pdf']);
    act('resume-ba', t('os.menu.resume_ba'), <FileText size={16} />, () => window.open(PERSONAL_INFO.resumes.ba, '_blank', 'noopener'), ['cv', 'resume', 'pdf']);
    act('email', t('os.menu.email'), <Mail size={16} />, () => (window.location.href = `mailto:${PERSONAL_INFO.email}`), ['contact', 'hire']);
    act('lang', t('os.palette.language'), <Languages size={16} />, () => setLanguage(language === 'en' ? 'sw' : 'en'), ['swahili', 'english', 'kiswahili']);
    act('simple', t('os.menu.simple'), <Rows3 size={16} />, () => setSimpleView(true), ['plain', 'list', 'print']);
    act('reset', t('os.menu.reset'), <RotateCcw size={16} />, resetLayout, ['layout', 'windows']);

    const link = (id: string, label: string, run: () => void) => {
      items.push({ id, label, group: t('os.palette.links'), icon: <ArrowUpRight size={16} /> });
      actions.set(id, run);
    };
    link('github', t('os.menu.github'), () => window.open(PERSONAL_INFO.links.github, '_blank', 'noopener'));
    link('linkedin', t('os.menu.linkedin'), () => window.open(PERSONAL_INFO.links.linkedin, '_blank', 'noopener'));
    items.push({ id: 'studio', label: t('os.menu.studio'), group: t('os.palette.links'), icon: <LayoutGrid size={16} /> });
    actions.set('studio', () => navigate('/studio'));

    return { items, actions };
  }, [t, language, setLanguage, openApp, openProject, setSimpleView, resetLayout, navigate, copyOf]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="palette"
          className="fixed inset-0 z-[2000] flex items-start justify-center bg-black/55 px-4 pt-[16vh] backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div role="dialog" aria-modal="true" aria-label={t('os.palette.label')} className="w-full max-w-[600px]">
            <ArcCommandPalette
              items={items}
              placeholder={t('os.palette.placeholder')}
              label={t('os.palette.label')}
              autoFocus
              onClose={onClose}
              onSelect={(item) => {
                onClose();
                actions.get(item.id)?.();
              }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
