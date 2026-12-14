import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LanguageToggle } from '../ui/LanguageToggle';
import { useLanguage } from '../../context/LanguageContext';
import { useLenis, useScrollToSection } from './lenis-context';
import { EASE } from './shared';

export function StudioNav() {
  const { t } = useLanguage();
  const lenis = useLenis();
  const scrollTo = useScrollToSection();
  const [open, setOpen] = useState(false);

  const links = [
    { id: '#studio-work', label: t('studio.nav_work') },
    { id: '#studio-services', label: t('studio.nav_services') },
    { id: '#studio-about', label: t('studio.nav_studio') },
    { id: '#studio-contact', label: t('studio.nav_contact') },
  ];

  // Freeze the page while the fullscreen menu is open.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    return () => lenis?.start();
  }, [open, lenis]);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4, ease: EASE }}
        className="fixed top-0 inset-x-0 z-[96] px-6 md:px-10 py-5 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent pointer-events-none"
      >
        <button
          onClick={() => go('#studio-hero')}
          data-cursor="link"
          className="pointer-events-auto font-display font-bold tracking-tight text-lg leading-none"
          aria-label="jacs.ai — top"
        >
          jacs<span className="text-pop">.ai</span>
        </button>

        <nav className="pointer-events-auto hidden md:flex items-center gap-7 text-[12px] font-medium uppercase tracking-[0.15em]">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              data-cursor="link"
              className="text-fog/60 hover:text-fog transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-3 md:gap-4">
          <LanguageToggle />
          <div className="hidden md:block w-px h-4 bg-white/20" />
          <Link
            to="/"
            data-cursor="link"
            className="hidden md:flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.15em] text-fog/60 hover:text-fog transition-colors"
          >
            {t('studio.nav_back')} <ArrowUpRight size={13} />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? t('studio.menu_close') : t('studio.menu_open')}
            className="md:hidden p-1.5"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Fullscreen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-[95] bg-void flex flex-col justify-center px-8 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {links.map((link, i) => (
                <div key={link.id} className="overflow-hidden">
                  <motion.button
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.06, ease: EASE }}
                    onClick={() => go(link.id)}
                    className="font-display font-bold uppercase tracking-tight text-5xl text-left py-1"
                  >
                    <span className="text-pop text-sm align-top mr-3">0{i + 1}</span>
                    {link.label}
                  </motion.button>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-14 pt-6 border-t border-white/10"
            >
              <Link
                to="/"
                className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.15em] text-fog/60"
              >
                {t('studio.footer_back')} <ArrowUpRight size={13} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
