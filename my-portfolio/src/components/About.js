import Section from './Section';
import { useLang } from '../i18n/LanguageContext';

export default function About() {
  const { t } = useLang();

  return (
    <Section id="about" kicker={t.about.kicker} title={t.about.title}>
      <div className="about-grid">
        <div className="about-text">
          <p className="about-lead">{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </div>

        <ul className="about-cards">
          {t.about.highlights.map((item) => (
            <li key={item.k} className="card about-card">
              <span className="about-card-key">{item.k}</span>
              <span className="about-card-val">{item.v}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
