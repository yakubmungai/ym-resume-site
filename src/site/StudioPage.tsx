import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';
import dnaImage from '../assets/dna.webp';
import tanshaImage from '../assets/tansha.webp';
import jacobosImage from '../assets/jacobos.webp';
import photo from '../assets/jacob.webp';
import { LanguageButton, useDocumentTitle, WRAP } from './shared';

const H2 = 'text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em]';
const LINK = 'underline decoration-signal underline-offset-4 hover:text-signal';
const SHOT = 'w-full rounded-md border border-paper-line object-cover object-top';
const START = 'inline-flex min-h-11 items-center rounded-md bg-paper-ink px-4 font-medium text-white hover:bg-signal';

/** No backend: the form opens a filled-in email to PERSONAL_INFO.email. */
function ProjectForm() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`${t('studio.mail_subject')} ${name}`);
    const body = encodeURIComponent(`${need}\n\n${name}\n${email}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const field = 'w-full rounded-md bg-white px-3.5 py-3 text-base text-paper-ink';

  return (
    <form id="start" onSubmit={submit} className="on-signal flex scroll-mt-6 flex-col gap-4 rounded-md bg-signal p-6 text-white sm:p-8">
      <h2 className="text-[26px] font-extrabold tracking-[-0.02em]">{t('studio.start')}</h2>
      <label className="flex flex-col gap-1.5 text-[15px] font-medium">
        {t('studio.form_name')}
        <input name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[15px] font-medium">
        {t('studio.form_email')}
        <input name="email" type="email" autoComplete="email" spellCheck={false} required value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
      </label>
      <label className="flex flex-col gap-1.5 text-[15px] font-medium">
        {t('studio.form_need')}
        <textarea name="need" rows={3} required value={need} onChange={(e) => setNeed(e.target.value)} className={cn(field, 'resize-y')} />
      </label>
      <button type="submit" className="min-h-12 cursor-pointer rounded-md bg-paper-ink px-5 font-medium text-white hover:bg-white hover:text-paper-ink">
        {t('studio.form_send')}
      </button>
      <p className="text-sm">
        {t('studio.form_note')}{' '}
        <a href={`mailto:${PERSONAL_INFO.email}`} className="underline underline-offset-4 [overflow-wrap:anywhere]">{PERSONAL_INFO.email}</a>
      </p>
    </form>
  );
}

export function StudioPage() {
  const { t } = useLanguage();
  useDocumentTitle(t('studio.title'));

  return (
    <div className="site min-h-screen bg-white font-site text-[17px] leading-[1.55] text-paper-ink">
      <header className={cn(WRAP, 'flex min-h-[76px] items-center justify-between gap-4 text-[15px] font-medium')}>
        <Link to="/studio" className="py-2 text-[22px] font-extrabold tracking-[-0.02em]">jacs.ai</Link>
        <nav aria-label={t('studio.nav_label')} className="flex items-center gap-4 lg:gap-7">
          <a href="#work" className="py-2.5 underline-offset-4 hover:underline max-md:hidden">{t('studio.nav_work')}</a>
          <a href="#how" className="py-2.5 underline-offset-4 hover:underline max-md:hidden">{t('studio.nav_how')}</a>
          <a href="#questions" className="py-2.5 underline-offset-4 hover:underline max-md:hidden">{t('studio.nav_faq')}</a>
          <LanguageButton />
          <a href="#start" className={START}>{t('studio.start')}</a>
        </nav>
      </header>

      <main>
        <div className={cn(WRAP, 'grid items-start gap-10 pb-20 pt-8 sm:pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:pb-26')}>
          <div className="flex flex-col items-start gap-6 lg:pt-6">
            <h1 className="text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">{t('studio.hero')}</h1>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
              <img src={photo} alt={t('studio.photo_alt')} width="96" height="96" className="size-24 shrink-0 rounded-md object-cover" />
              <p className="max-w-[540px] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.45]">{t('studio.intro')}</p>
            </div>
            <a href="#work" className={cn(LINK, 'py-2.5 font-medium')}>{t('studio.see_work')}</a>
          </div>
          <ProjectForm />
        </div>

        <section id="work" aria-labelledby="work-h" className={cn(WRAP, 'pb-20 lg:pb-26')}>
          <h2 id="work-h" className={cn(H2, 'mb-8')}>{t('studio.work')}</h2>
          <img src={dnaImage} alt="Crafted by DNA" loading="lazy" width="1400" height="802" className={cn(SHOT, 'aspect-[4/3] md:aspect-[21/9]')} />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 pt-5">
            <h3 className="text-[26px] font-extrabold">Crafted by DNA</h3>
            <a href="https://craftedbydna.com" target="_blank" rel="noopener noreferrer" className={cn(LINK, 'py-2.5')}>craftedbydna.com</a>
          </div>
          <dl className="grid gap-5 pt-3 md:grid-cols-3 md:gap-6">
            {(['needed', 'built', 'result'] as const).map((key) => (
              <div key={key}>
                <dt className="text-sm font-medium text-paper-muted">{t(`studio.${key}`)}</dt>
                <dd className="mt-1">{t(`studio.dna_${key}`)}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-10 pt-14 md:grid-cols-2">
            {[
              { name: 'Tansha', image: tanshaImage, text: t('studio.tansha_text'), link: <a href="https://tansha.org" target="_blank" rel="noopener noreferrer" className={cn(LINK, 'py-2.5')}>tansha.org</a> },
              { name: 'jacob/os', image: jacobosImage, text: t('studio.os_text'), link: <Link to="/os" className={cn(LINK, 'py-2.5')}>{t('studio.open_it')}</Link> },
            ].map((site) => (
              <article key={site.name}>
                <img src={site.image} alt={site.name} loading="lazy" className={cn(SHOT, 'aspect-video')} />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 pt-3">
                  <h3 className="text-[22px] font-extrabold">{site.name}</h3>
                  {site.link}
                </div>
                <p className="text-paper-muted">{site.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="who-h" className={cn(WRAP, 'grid gap-5 pb-20 lg:grid-cols-2 lg:gap-14 lg:pb-26')}>
          <h2 id="who-h" className={H2}>{t('studio.who_h')}</h2>
          <p className="max-w-[620px] text-[19px]">{t('studio.who_p')}</p>
        </section>

        <div className={cn(WRAP, 'grid gap-14 pb-20 lg:grid-cols-2 lg:pb-26')}>
          <section aria-labelledby="get-h">
            <h2 id="get-h" className={cn(H2, 'mb-4')}>{t('studio.get_h')}</h2>
            <ul>
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="grid grid-cols-[24px_minmax(0,1fr)] gap-3 py-3 text-lg">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 size-6 text-signal" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {t(`studio.get_${n}`)}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="build-h">
            <h2 id="build-h" className={cn(H2, 'mb-4')}>{t('studio.build_h')}</h2>
            <ul>
              {[1, 2, 3].map((n) => (
                <li key={n} className="border-t border-paper-line py-5 first:border-t-0">
                  <h3 className="text-[19px] font-bold">{t(`studio.build_${n}_t`)}</h3>
                  <p className="text-paper-muted">{t(`studio.build_${n}_d`)}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section id="how" aria-labelledby="how-h" className={cn(WRAP, 'pb-20 lg:pb-26')}>
          <h2 id="how-h" className={cn(H2, 'mb-8')}>{t('studio.how_h')}</h2>
          <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
            {[1, 2, 3].map((n) => (
              <li key={n}>
                <span aria-hidden="true" className="block text-[56px] font-extrabold leading-none text-signal">{n}</span>
                <h3 className="mb-1 mt-3 text-xl font-bold">{t(`studio.how_${n}_t`)}</h3>
                <p className="text-paper-muted">{t(`studio.how_${n}_d`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="questions" aria-labelledby="faq-h" className={cn(WRAP, 'grid gap-6 pb-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:pb-26')}>
          <h2 id="faq-h" className={H2}>{t('studio.faq_h')}</h2>
          <div>
            {[1, 2, 3].map((n) => (
              <div key={n} className="border-t border-paper-line py-5 first:border-t-0 first:pt-0">
                <h3 className="mb-1 text-[19px] font-bold">{t(`studio.faq_${n}_q`)}</h3>
                <p className="text-paper-muted">{t(`studio.faq_${n}_a`)}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="on-signal bg-signal text-white">
        <div className={cn(WRAP, 'flex flex-wrap items-center justify-between gap-6 pb-10 pt-18')}>
          <h2 className="text-[clamp(2.2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{t('studio.close_h')}</h2>
          <div className="flex flex-col items-start gap-2.5">
            <a href="#start" className="inline-flex min-h-12 items-center rounded-md bg-white px-5 font-medium text-paper-ink hover:bg-paper-ink hover:text-white">
              {t('studio.start')}
            </a>
            <p className="text-[15px]">
              {t('studio.close_or')}{' '}
              <a href={`mailto:${PERSONAL_INFO.email}`} className="underline underline-offset-4 [overflow-wrap:anywhere]">{PERSONAL_INFO.email}</a>
            </p>
          </div>
        </div>
        <div className={cn(WRAP, 'pb-8 text-[15px]')}>
          <Link to="/" className="inline-block py-2.5 underline underline-offset-4">{t('studio.portfolio')}</Link>
        </div>
      </footer>
    </div>
  );
}
