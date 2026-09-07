import { useEffect, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import { profile } from '../i18n/content';
import { ArrowUpIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

export default function Footer() {
  const { t } = useLang();
  const [showTop, setShowTop] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-name">
          © {year} {profile.name}. {t.footer.rights}
        </p>
        <p className="footer-built">{t.footer.built}</p>
        <div className="footer-social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label={t.contact.emailLabel}><MailIcon /></a>
        </div>
      </div>

      <a
        href="#top"
        className={`to-top ${showTop ? 'is-visible' : ''}`}
        aria-label={t.a11y.backToTop}
        title={t.a11y.backToTop}
      >
        <ArrowUpIcon />
      </a>
    </footer>
  );
}
