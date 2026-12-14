import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { EASE, Reveal, Magnetic, SectionHead } from './shared';

function ContactForm() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // No backend: submissions open a pre-filled email to PERSONAL_INFO.email.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`jacs.ai — project inquiry from ${name || 'the studio site'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const fieldClass =
    'w-full bg-transparent border-b border-white/15 py-4 text-base md:text-lg font-light text-fog placeholder:text-fog/25 focus:outline-none focus:border-pop transition-colors duration-300';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
        <div>
          <label htmlFor="studio-name" className="block text-[10px] font-bold uppercase tracking-[0.25em] text-fog/35 mb-1">
            {t('studio.form_name')}
          </label>
          <input
            id="studio-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('studio.ph_name')}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="studio-email" className="block text-[10px] font-bold uppercase tracking-[0.25em] text-fog/35 mb-1">
            {t('studio.form_email')}
          </label>
          <input
            id="studio-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('studio.ph_email')}
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="studio-message" className="block text-[10px] font-bold uppercase tracking-[0.25em] text-fog/35 mb-1">
          {t('studio.form_message')}
        </label>
        <textarea
          id="studio-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('studio.ph_message')}
          className={`${fieldClass} resize-none`}
        />
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 pt-2">
        <Magnetic>
          <button
            type="submit"
            data-cursor="link"
            className="w-full sm:w-auto px-9 py-4 bg-pop text-black font-bold uppercase tracking-[0.2em] text-[11px] rounded-full hover:bg-fog transition-colors duration-300"
          >
            {t('studio.form_submit')}
          </button>
        </Magnetic>
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          data-cursor="link"
          className="text-[11px] font-bold uppercase tracking-[0.2em] text-fog/40 hover:text-fog transition-colors text-center sm:text-left"
        >
          {t('studio.form_or')}
        </a>
      </div>
    </form>
  );
}

export function StudioContact() {
  const { t } = useLanguage();

  return (
    <section id="studio-contact" className="px-6 md:px-10 py-24 md:py-40">
      <div className="max-w-[1600px] mx-auto">
        <SectionHead index="05" label={t('studio.contact_label')} />

        <div className="flex items-center gap-3 mb-8">
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pop opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pop" />
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-fog/50">
            {t('studio.contact_avail')}
          </span>
        </div>

        <h3 className="font-display font-bold uppercase tracking-tight leading-[0.9] text-[clamp(3rem,11vw,10rem)] mb-14 md:mb-20">
          <Reveal>
            <span>{t('studio.contact_h1')}</span>
          </Reveal>{' '}
          <Reveal delay={0.12}>
            <em className="font-serif-display italic font-normal normal-case text-pop">
              {t('studio.contact_h2')}
            </em>
          </Reveal>
        </h3>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, ease: EASE }}
            className="md:col-span-5 space-y-8"
          >
            <p className="text-fog/50 font-light leading-relaxed max-w-sm text-sm md:text-base">
              {t('studio.contact_sub')}
            </p>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              data-cursor="link"
              className="group inline-flex items-center gap-2 text-lg md:text-xl font-medium border-b border-white/20 pb-1 hover:border-pop hover:text-pop transition-colors duration-300"
            >
              {PERSONAL_INFO.email}
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <div className="flex gap-5 pt-2">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                data-cursor="link"
                className="text-fog/40 hover:text-pop transition-colors"
              >
                <Github size={18} />
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-cursor="link"
                className="text-fog/40 hover:text-pop transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1, delay: 0.1, ease: EASE }}
            className="md:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
