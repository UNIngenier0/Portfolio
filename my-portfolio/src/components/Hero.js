import { useLang } from '../i18n/LanguageContext';
import { profile } from '../i18n/content';
import { ArrowIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

// Fragmento decorativo que resume el perfil como si fuera codigo.
const CODE_LINES = [
  { t: 'kw', v: 'const ' }, { t: 'fn', v: 'engineer' }, { t: 'op', v: ' = {' }, { t: 'br' },
  { t: 'key', v: '  stack' }, { t: 'op', v: ': [' }, { t: 'str', v: "'React'" }, { t: 'op', v: ', ' },
  { t: 'str', v: "'TypeScript'" }, { t: 'op', v: ', ' }, { t: 'str', v: "'FastAPI'" }, { t: 'op', v: '],' }, { t: 'br' },
  { t: 'key', v: '  ai' }, { t: 'op', v: ': [' }, { t: 'str', v: "'CLIP'" }, { t: 'op', v: ', ' },
  { t: 'str', v: "'RAG'" }, { t: 'op', v: ', ' }, { t: 'str', v: "'PyTorch'" }, { t: 'op', v: '],' }, { t: 'br' },
  { t: 'key', v: '  icpc' }, { t: 'op', v: ': ' }, { t: 'num', v: '2024' }, { t: 'op', v: ',' }, { t: 'br' },
  { t: 'key', v: '  shipping' }, { t: 'op', v: ': ' }, { t: 'kw', v: 'true' }, { t: 'br' },
  { t: 'op', v: '};' },
];

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
      </div>
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-badge">
            <span className="pulse" aria-hidden="true" />
            {t.hero.badge}
          </p>

          <p className="hero-greeting">{t.hero.greeting}</p>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-role">{t.hero.role}</p>
          <p className="hero-sub">{t.hero.sub}</p>
          <p className="hero-pitch">{t.hero.pitch}</p>

          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects">
              {t.hero.ctaProjects} <ArrowIcon />
            </a>
            <a className="btn btn-ghost" href="#contact">
              {t.hero.ctaContact}
            </a>
            <a className="btn btn-ghost" href={profile.cv} download>
              <DownloadIcon /> {t.nav.cv}
            </a>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label={t.contact.emailLabel} className="social-link">
              <MailIcon />
            </a>
            <span className="hero-location">{profile.location}</span>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="code-card">
            <div className="code-bar">
              <span className="dot dot-r" />
              <span className="dot dot-y" />
              <span className="dot dot-g" />
              <span className="code-file">profile.ts</span>
            </div>
            <pre className="code-body">
              <code>
                {CODE_LINES.map((piece, i) =>
                  piece.t === 'br' ? <br key={i} /> : (
                    <span key={i} className={`tk tk-${piece.t}`}>{piece.v}</span>
                  )
                )}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="hero-stats">
          {t.hero.stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
