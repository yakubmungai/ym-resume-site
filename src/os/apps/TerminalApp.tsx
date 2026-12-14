import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { PERSONAL_INFO } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { ALL_WORK, findWork } from '../apps';
import { useWindows } from '../WindowManager';
import { useWorkCopy } from '../work-copy';

const PROMPT_HUE = '#3DD68C';

interface Line {
  id: number;
  node: ReactNode;
}

function Prompt({ cmd }: { cmd?: string }) {
  return (
    <span>
      <span style={{ color: PROMPT_HUE }}>jacob@hou</span>
      <span className="text-os-subtle"> ~ % </span>
      {cmd ? <span className="text-os-ink">{cmd}</span> : null}
    </span>
  );
}

export function TerminalApp() {
  const { t, language, setLanguage } = useLanguage();
  const { open, openProject, focused } = useWindows();
  const navigate = useNavigate();
  const copyOf = useWorkCopy();
  const [lines, setLines] = useState<Line[]>([]);
  // A short scripted intro so the window is never empty. Rendered live, so it
  // follows the language toggle; `clear` hides it.
  const [showIntro, setShowIntro] = useState(true);
  const intro = [
    <Prompt cmd="whoami" />,
    <span className="text-os-ink">{t('os.terminal.whoami')}</span>,
    <Prompt cmd="ls ~/work" />,
    <span className="text-os-muted">{ALL_WORK.map((w) => w.slug + '/').join('  ')}</span>,
    <span className="text-os-subtle">{t('os.terminal.hint')}</span>,
  ];
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const nextId = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const push = (...nodes: ReactNode[]) =>
    setLines((prev) => [...prev, ...nodes.map((node) => ({ id: nextId.current++, node }))]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [lines]);

  useEffect(() => {
    if (focused === 'terminal') inputRef.current?.focus({ preventScroll: true });
  }, [focused]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    push(<Prompt cmd={cmd} />);
    if (!cmd) return;
    setHistory((h) => [cmd, ...h].slice(0, 30));
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ');

    switch (name.toLowerCase()) {
      case 'help':
        push(
          <span className="text-os-ink">{t('os.terminal.help_title')}</span>,
          ...[
            ['whoami', 'help_whoami'],
            ['work', 'help_work'],
            ['open <name>', 'help_open'],
            ['resume', 'help_resume'],
            ['contact', 'help_contact'],
            ['studio', 'help_studio'],
            ['sw | en', 'help_lang'],
            ['clear', 'help_clear'],
          ].map(([c, key]) => (
            <span>
              <span className="inline-block w-28 text-os-ink">{c}</span>
              <span className="text-os-muted">{t(`os.terminal.${key}`)}</span>
            </span>
          ))
        );
        break;
      case 'whoami':
        push(<span className="text-os-ink">{t('os.terminal.whoami')}</span>);
        break;
      case 'work':
      case 'ls':
        push(
          ...ALL_WORK.map((w) => (
            <span>
              <span className="inline-block w-28" style={{ color: w.hue }}>
                {w.slug}
              </span>
              <span className="text-os-muted">{copyOf(w).blurb}</span>
            </span>
          ))
        );
        open('work');
        break;
      case 'open':
      case 'cd': {
        const target = arg.replace(/\/$/, '').replace(/^~\/work\//, '');
        const item = findWork(target);
        if (!item) {
          push(<span className="text-[#F97362]">{`${t('os.terminal.no_project')} "${target}"`}</span>);
          break;
        }
        push(<span className="text-os-muted">{`${t('os.terminal.opening')} ${item.title}…`}</span>);
        openProject(item.slug);
        break;
      }
      case 'resume':
      case 'cv':
        push(<span className="text-os-muted">{`${t('os.terminal.opening')} ${t('os.apps.resume')}…`}</span>);
        open('resume');
        break;
      case 'contact':
      case 'email':
        push(
          <span>
            <a className="text-os-ink underline decoration-white/30 underline-offset-2" href={`mailto:${PERSONAL_INFO.email}`}>
              {PERSONAL_INFO.email}
            </a>
          </span>
        );
        open('contact');
        break;
      case 'studio':
        navigate('/studio');
        break;
      case 'sw':
      case 'en': {
        const lang = name.toLowerCase() as 'sw' | 'en';
        setLanguage(lang);
        push(<span className="text-os-muted">{lang === 'sw' ? 'lugha imewekwa Kiswahili' : 'language set to English'}</span>);
        break;
      }
      case 'clear':
        setLines([]);
        setShowIntro(false);
        break;
      default:
        push(<span className="text-[#F97362]">{`${t('os.terminal.not_found')} ${name}`}</span>);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(input);
      setInput('');
      setCursor(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      if (next >= 0) {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setInput(next >= 0 ? history[next] : '');
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      setInput('');
    }
  };

  return (
    <div
      className="min-h-full cursor-text px-4 py-3 font-os-mono text-[12.5px] leading-[1.85]"
      onClick={() => inputRef.current?.focus()}
      lang={language}
    >
      {showIntro
        ? intro.map((node, i) => (
            <div key={`intro-${i}`} className="whitespace-pre-wrap break-words">
              {node}
            </div>
          ))
        : null}
      {lines.map((line) => (
        <div key={line.id} className="whitespace-pre-wrap break-words">
          {line.node}
        </div>
      ))}
      <div className="flex items-center">
        <Prompt />
        <label className="sr-only" htmlFor="os-terminal-input">
          {t('os.terminal.label')}
        </label>
        <input
          id="os-terminal-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="ml-1 min-w-0 flex-1 bg-transparent text-os-ink caret-[#3DD68C] outline-none"
        />
      </div>
      <div ref={endRef} />
    </div>
  );
}
