import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { EASE, Reveal } from './shared';

export function StudioProcess() {
  const { t } = useLanguage();

  return (
    <section id="studio-process" className="px-6 md:px-10 py-24 md:py-40">
      <div className="max-w-[1600px] mx-auto grid md:grid-cols-12 gap-10 md:gap-16">
        {/* Sticky label column */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32 space-y-6">
            <div className="flex items-end gap-4">
              <Reveal>
                <span className="font-display text-xs md:text-sm text-pop tracking-widest">(03)</span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="font-display font-bold uppercase tracking-tight leading-[0.9] text-4xl md:text-6xl">
                  {t('studio.process_label')}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <p className="font-serif-display italic text-xl md:text-2xl text-fog/50">
                {t('studio.process_intro')}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Steps */}
        <div className="md:col-span-8">
          {[1, 2, 3, 4].map((n, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: EASE }}
              className="group border-t border-white/10 last:border-b py-10 md:py-14 grid grid-cols-[auto_1fr] gap-6 md:gap-10 items-start"
            >
              <span className="studio-outline font-display font-bold leading-none text-5xl md:text-7xl group-hover:text-pop transition-colors duration-500 [transition-property:color,-webkit-text-stroke-color]">
                0{n}
              </span>
              <div className="space-y-3 pt-1 md:pt-3">
                <h3 className="font-display font-bold uppercase tracking-tight text-2xl md:text-3xl">
                  {t(`studio.proc_${n}_t`)}
                </h3>
                <p className="text-fog/45 font-light text-sm md:text-base leading-relaxed max-w-lg">
                  {t(`studio.proc_${n}_d`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
