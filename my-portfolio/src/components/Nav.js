import { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import { useActiveSection } from '../hooks/useReveal';
import { profile } from '../i18n/content';
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

const SECTION_IDS = ['about', 'skills', 'experience', 'projects', 'contact'];

export default function Nav({ theme, onToggleTheme }) {
  const { lang, t, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bloquea el scroll del fondo mientras el menu movil esta abierto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = SECTION_IDS.map((id) => ({ id, label: t.nav[id] }));

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">DR</span>
          <span className="brand-text">
            {profile.name}
            <span className="brand-sub">Software Engineer</span>
          </span>
        </a>

        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="nav-cv" href={profile.cv} download onClick={() => setOpen(false)}>
            <DownloadIcon /> {t.nav.cv}
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn lang-btn"
            onClick={toggle}
            aria-label={t.a11y.toggleLang}
            title={t.a11y.toggleLang}
          >
            <span className={lang === 'es' ? 'is-on' : ''}>ES</span>
            <span className="lang-sep">/</span>
            <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={t.a11y.toggleTheme}
            title={t.a11y.toggleTheme}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label={t.nav.menu}
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
