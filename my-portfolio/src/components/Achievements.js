import Section from './Section';
import { useLang } from '../i18n/LanguageContext';
import { CapIcon, TrophyIcon } from './Icons';

export default function Achievements() {
  const { t } = useLang();
  const a = t.achievements;

  return (
    <Section id="achievements" kicker={a.kicker} title={a.title}>
      <div className="achievements-grid">
        <div className="achievements-col">
          {a.awards.map((award) => (
            <article key={award.title} className="card award-card">
              <span className="award-icon" aria-hidden="true"><TrophyIcon /></span>
              <div>
                <h3>{award.title}</h3>
                <p className="award-org">{award.org}</p>
                <p className="award-desc">{award.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="achievements-col">
          <h3 className="sub-heading">{a.educationTitle}</h3>
          {a.education.map((edu) => (
            <article key={edu.degree} className="card award-card">
              <span className="award-icon" aria-hidden="true"><CapIcon /></span>
              <div>
                <h4>{edu.degree}</h4>
                <p className="award-org">
                  {edu.org}
                  {edu.period ? ` · ${edu.period}` : ''}
                </p>
                <p className="award-desc">{edu.desc}</p>
              </div>
            </article>
          ))}

          <h3 className="sub-heading">{a.languagesTitle}</h3>
          <ul className="lang-list card">
            {a.languages.map((l) => (
              <li key={l.name}>
                <div className="lang-row">
                  <span className="lang-name">{l.name}</span>
                  <span className="lang-level">{l.level}</span>
                </div>
                <div className="meter" role="presentation">
                  <span className="meter-fill" style={{ width: `${l.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
