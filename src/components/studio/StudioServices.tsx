import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { EASE, SectionHead } from './shared';

export function StudioServices() {
  const { t } = useLanguage();

  return (
    <section id="studio-services" className="px-6 md:px-10 py-24 md:py-40">
      <div className="max-w-[1600px] mx-auto">
        <SectionHead index="02" label={t('studio.services_label')} />

        <div>
          {[1, 2, 3, 4].map((n, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}
              data-cursor="link"
              className="group grid md:grid-cols-12 gap-3 md:gap-8 items-baseline border-t border-white/10 last:border-b py-8 md:py-12 transition-colors duration-500 hover:border-white/25"
            >
              <span className="md:col-span-1 font-display text-sm text-fog/30 group-hover:text-pop transition-colors duration-300">
                0{n}
              </span>
              <h3 className="md:col-span-6 font-display font-bold uppercase tracking-tight leading-none text-3xl md:text-5xl md:group-hover:translate-x-3 transition-transform duration-500 ease-out">
                {t(`studio.svc_${n}_t`)}
              </h3>
              <p className="md:col-span-5 text-fog/45 font-light text-sm md:text-base leading-relaxed max-w-md">
                {t(`studio.svc_${n}_d`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
