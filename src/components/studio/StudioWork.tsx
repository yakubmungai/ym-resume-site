import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { WEB_SHOWCASE } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '../../lib/utils';
import { EASE, SectionHead } from './shared';

interface ShowcaseProject {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  href?: string;
  isLive?: boolean;
  image?: string;
}

function WorkRow({ project, index }: { project: ShowcaseProject; index: number }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);

  // Scroll parallax on the FRAME, not the image: zoom-cropping the image to
  // hide drift gaps cut ~14% off the site screenshots. The frame drifting a
  // few px keeps the motion while the full screenshot stays visible.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  const flipped = index % 2 === 1;

  const inner = (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 1, ease: EASE }}
      className="grid md:grid-cols-12 gap-6 md:gap-10 items-center border-t border-white/10 py-10 md:py-16"
    >
      <div className="hidden md:block md:col-span-1 font-display text-sm text-fog/25 self-start pt-2">
        0{index + 1}
      </div>

      <div className={cn('md:col-span-7', flipped && 'md:order-last')}>
        {project.image ? (
          // aspect-video matches the ~16:9 screenshots so object-cover crops nothing
          <motion.div style={{ y }} className="aspect-video overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 md:group-hover:scale-[1.03] transition-[filter,transform] duration-700 ease-out"
            />
          </motion.div>
        ) : (
          <motion.div style={{ y }} className="aspect-video bg-white/[0.03] border border-white/10 flex items-center justify-center">
            <span className="studio-outline font-display font-bold uppercase text-4xl">{project.title}</span>
          </motion.div>
        )}
      </div>

      <div className={cn('md:col-span-4 space-y-4 md:space-y-5', flipped && 'md:text-right')}>
        <div className={cn('flex items-center gap-3', flipped && 'md:justify-end')}>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-fog/40">
            {project.category}
          </span>
          {project.isLive && (
            <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-pop">
              <span className="w-1 h-1 rounded-full bg-pop animate-pulse" />
              {t('studio.work_live')}
            </span>
          )}
        </div>

        <h3 className="font-display font-bold uppercase tracking-tight leading-[0.95] text-3xl md:text-5xl group-hover:text-pop transition-colors duration-500">
          {project.title}
        </h3>

        <p className={cn('text-fog/45 font-light text-sm leading-relaxed max-w-sm', flipped && 'md:ml-auto')}>
          {project.description}
        </p>

        <div className={cn('flex flex-wrap gap-2', flipped && 'md:justify-end')}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 border border-white/15 rounded-full text-[9px] font-bold uppercase tracking-widest text-fog/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.href && (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-fog/60 group-hover:text-pop transition-colors duration-300',
              flipped && 'md:flex-row-reverse'
            )}
          >
            {t('studio.work_visit')} <ArrowUpRight size={14} />
          </span>
        )}
      </div>
    </motion.div>
  );

  return project.href ? (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t('studio.work_visit')} — ${project.title}`}
      data-cursor="view"
      className="group block"
    >
      {inner}
    </a>
  ) : (
    <div className="group">{inner}</div>
  );
}

export function StudioWork() {
  const { t } = useLanguage();

  return (
    <section id="studio-work" className="px-6 md:px-10 py-24 md:py-40">
      <div className="max-w-[1600px] mx-auto">
        <SectionHead index="01" label={t('studio.work_label')} />
        <div>
          {WEB_SHOWCASE.map((project, i) => (
            <WorkRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
