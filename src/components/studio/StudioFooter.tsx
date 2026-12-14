import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function StudioFooter() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-white/10 px-6 md:px-10 pt-16 md:pt-24 pb-8 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <div className="studio-outline font-display font-bold uppercase tracking-tight leading-[0.8] text-[19vw] md:text-[16vw] select-none text-center pointer-events-none"
          aria-hidden="true"
        >
          jacs.ai
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-10 md:mt-16 pt-6 border-t border-white/5 text-fog/35">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em]">
            © 2026 jacs.ai — {t('studio.footer_tag')}
          </div>
          <Link
            to="/"
            data-cursor="link"
            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] hover:text-fog transition-colors"
          >
            {t('studio.footer_back')} <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
