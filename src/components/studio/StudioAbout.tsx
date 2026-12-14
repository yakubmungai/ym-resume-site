import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import pfpImage from '../../assets/pfp_black_bg.png';
import { EASE, SectionHead } from './shared';

const FACTS = [1, 2, 3, 4] as const;

export function StudioAbout() {
  const { t } = useLanguage();

  return (
    <section id="studio-about" className="px-6 md:px-10 py-24 md:py-40">
      <div className="max-w-[1600px] mx-auto">
        <SectionHead index="04" label={t('studio.about_label')} />

        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-7 space-y-8 md:space-y-10">
            <motion.h3
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: EASE }}
              className="font-serif-display italic text-3xl md:text-5xl leading-tight text-fog/90 max-w-2xl"
            >
              {t('studio.about_h')}
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, delay: 0.1, ease: EASE }}
              className="space-y-5 text-fog/50 font-light leading-relaxed max-w-xl text-sm md:text-base"
            >
              <p>{t('studio.about_p1')}</p>
              <p>{t('studio.about_p2')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="grid grid-cols-2 gap-x-8 gap-y-6 pt-4 max-w-xl"
            >
              {FACTS.map((n) => (
                <div key={n} className="space-y-1.5 border-t border-white/10 pt-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-fog/30">
                    {t(`studio.fact_${n}_k`)}
                  </div>
                  <div className="text-sm font-medium">{t(`studio.fact_${n}_v`)}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
            className="md:col-span-5 group"
          >
            <div className="aspect-[4/5] overflow-hidden border border-white/10">
              <img
                src={pfpImage}
                alt="Jacob J. Mungai"
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-[filter] duration-700 ease-out"
              />
            </div>
            <div className="flex items-center justify-between mt-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-fog/40">
                {t('studio.about_caption')}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-pop" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
