'use client';
// Ordinary document links support the static Vercel deployment.
/* oxlint-disable next/no-html-link-for-pages */
import { useRef, type PointerEvent } from 'react';
import { typography } from '../lib/typography';
import { ArrowUpRight, ArrowRight, ArrowLeft } from 'lucide-react';
import { projects } from '../lib/projects';
import { useLanguage } from './language';
import { SoundToggle } from './sound-provider';
import { ProjectCover } from './project-cover';
import { OptimizedImage } from './optimized-image';
import { EmailButton } from './email-button';

export function Header({ active = 'home' }: { active?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <header className="header">
      <nav aria-label={t('Основная навигация', 'Main navigation')}>
        <a href="/" aria-current={active === 'home' ? 'page' : undefined}>
          {t('Домой', 'Home')}
        </a>
        <a
          href="/about"
          aria-current={active === 'about' ? 'page' : undefined}
        >
          {t('Обо мне', 'About')}
        </a>
        <a
          href="https://t.me/huhuhuqq"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('Написать', 'Get in touch')}
        </a>
      </nav>
      <p className="nav-note">
        {t('Портфолио', 'Portfolio')}
        <br />
        {t('Руслана Мелкумяна', 'Ruslan Melkumyan')}
      </p>
      <div className="header-actions">
        <div
          className="language-switch"
          role="group"
          aria-label={t('Язык', 'Language')}
        >
          <button
            type="button"
            lang="ru"
            onClick={() => setLang('ru')}
            aria-pressed={lang === 'ru'}
          >
            RU
          </button>
          <span>/</span>
          <button
            type="button"
            lang="en"
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
        </div>
        <SoundToggle />
      </div>
    </header>
  );
}
export function Footer() {
  const { t } = useLanguage();
  return (
    <footer id="contacts">
      <div className="footer-links">
        <a
          href="https://t.me/huhuhuqq"
          target="_blank"
          rel="noopener noreferrer"
        >
          Telegram <ArrowUpRight />
        </a>
        <EmailButton />
      </div>
      <span className="mono">
        {t('Руслан Мелкумян', 'Ruslan Melkumyan')} © 2026
      </span>
    </footer>
  );
}
export function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="design-tags">
      {tags.map((tag) => (
        <span key={tag}>{typography(tag)}</span>
      ))}
    </div>
  );
}

function tiltAward(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse') return;

  const cover = event.currentTarget;
  const rect = cover.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  cover.style.setProperty('--award-skew', `${(0.5 - x) * 11}deg`);
  cover.style.setProperty('--award-scale', `${0.99 + y * 0.04}`);
  cover.style.setProperty('--award-light-x', `${x * 100}%`);
  cover.style.setProperty('--award-light-y', `${y * 100}%`);
}

export function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
  index?: number;
}) {
  const { lang } = useLanguage();
  const p = lang === 'en' ? project.en : project;
  const { award } = project;
  const pull = useRef<{ pointerId: number; x: number; y: number; height: number; dragged: boolean } | null>(null);
  const suppressAwardClick = useRef(false);

  function startAwardPull(event: PointerEvent<HTMLDivElement>) {
    suppressAwardClick.current = false;
    if (!event.isPrimary || event.button !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    pull.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      height: event.currentTarget.offsetHeight,
      dragged: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveAwardPull(event: PointerEvent<HTMLDivElement>) {
    const active = pull.current;
    if (!active || active.pointerId !== event.pointerId || !active.height) return;

    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    if (!active.dragged && Math.hypot(dx, dy) < 5) return;

    active.dragged = true;
    const ribbon = event.currentTarget;
    const shear = Math.max(-13, Math.min(13, -Math.atan(dx / active.height) * 180 / Math.PI));
    const stretch = Math.max(0.91, Math.min(1.19, 1 + dy / active.height * 0.65));
    ribbon.dataset.dragging = '';
    ribbon.style.setProperty('--award-pull-skew', `${shear}deg`);
    ribbon.style.setProperty('--award-pull-scale', String(stretch));
  }

  function endAwardPull(event: PointerEvent<HTMLDivElement>) {
    const active = pull.current;
    if (!active || active.pointerId !== event.pointerId) return;

    suppressAwardClick.current = active.dragged && event.type === 'pointerup';
    pull.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  return (
    <a
      href={`/projects/${project.slug}`}
      className="project-card"
      aria-label={`${p.title} — ${p.subtitle}${award ? `. ${award.label[lang]}` : ''}`}
      draggable={award ? false : undefined}
      onClick={award ? (event) => {
        const fromAward = event.target instanceof Element && event.target.closest('.project-award');
        if (suppressAwardClick.current && fromAward) event.preventDefault();
        suppressAwardClick.current = false;
      } : undefined}

    >
      <div className="cover project-card-cover" onPointerMove={award ? tiltAward : undefined}>
        <ProjectCover project={project} title={p.title} />
        {award && (
          <div
            className="project-award"
            aria-hidden="true"
            onPointerDown={startAwardPull}
            onPointerMove={moveAwardPull}
            onPointerUp={endAwardPull}
            onPointerCancel={endAwardPull}
            onLostPointerCapture={endAwardPull}
          >
            <div className="project-award-face">
              <div className="project-award-shadow" />
              <OptimizedImage src={`/media/awards/${award.image}`} alt="" width={104} height={161} draggable={false} />
              <div className="project-award-glare" />
            </div>
          </div>
        )}
      </div>
      <div className="project-caption">
        <h2>{typography(p.title)}</h2>
        <div>
          <p>{project.year}</p>
          <p>{typography(p.subtitle)}</p>
        </div>
      </div>
      <Tags tags={p.tags} />
    </a>
  );
}
export function Back() {
  const { t } = useLanguage();
  return (
    <a
      className="back-link"
      href="/#projects"
    >
      <ArrowLeft size={14} /> {t('Все проекты', 'All projects')}
    </a>
  );
}
export { ArrowRight, ArrowUpRight };
