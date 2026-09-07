import { useState } from 'react';
import Section from './Section';
import { useLang } from '../i18n/LanguageContext';
import { profile } from '../i18n/content';
import { CheckIcon, CopyIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './Icons';

function CopyButton({ value }) {
  const { t } = useLang();
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch (e) {
      /* sin permiso de portapapeles: el usuario puede copiar a mano */
    }
  };

  return (
    <button type="button" className="copy-btn" onClick={copy} aria-label={t.contact.copy}>
      {done ? <CheckIcon /> : <CopyIcon />}
      <span>{done ? t.contact.copied : t.contact.copy}</span>
    </button>
  );
}

export default function Contact() {
  const { t } = useLang();

  const cards = [
    {
      key: 'email',
      icon: <MailIcon />,
      label: t.contact.emailLabel,
      value: profile.email,
      href: `mailto:${profile.email}`,
      copyable: true,
    },
    {
      key: 'phone',
      icon: <PhoneIcon />,
      label: t.contact.phoneLabel,
      value: profile.phone,
      href: `tel:${profile.phoneHref}`,
      copyable: true,
    },
    {
      key: 'github',
      icon: <GithubIcon />,
      label: t.contact.githubLabel,
      value: profile.githubHandle,
      href: profile.github,
      external: true,
    },
    {
      key: 'linkedin',
      icon: <LinkedinIcon />,
      label: t.contact.linkedinLabel,
      value: profile.linkedinHandle,
      href: profile.linkedin,
      external: true,
    },
  ];

  return (
    <Section id="contact" kicker={t.contact.kicker} title={t.contact.title} lead={t.contact.lead} className="contact">
      <div className="contact-grid">
        {cards.map((card) => (
          <div key={card.key} className="card contact-card">
            <span className="contact-icon" aria-hidden="true">{card.icon}</span>
            <div className="contact-body">
              <span className="contact-label">{card.label}</span>
              <a
                className="contact-value"
                href={card.href}
                {...(card.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {card.value}
              </a>
            </div>
            {card.copyable && <CopyButton value={card.value} />}
          </div>
        ))}
      </div>

      <div className="contact-cta">
        <a className="btn btn-primary" href={`mailto:${profile.email}`}>
          <MailIcon /> {t.contact.cta}
        </a>
        <a className="btn btn-ghost" href={profile.cv} download>
          <DownloadIcon /> {t.nav.cv}
        </a>
      </div>
    </Section>
  );
}
