import Section from './Section';
import { useLang } from '../i18n/LanguageContext';
import { experienceMeta } from '../i18n/content';

export default function Experience() {
  const { t } = useLang();

  return (
    <Section id="experience" kicker={t.experience.kicker} title={t.experience.title}>
      <ol className="timeline">
        {experienceMeta.map((meta) => {
          const job = t.experience.items[meta.id];
          return (
            <li key={meta.id} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <article className="card job-card">
                <p className="job-period">{job.period}</p>
                <h3 className="job-role">{job.role}</h3>
                <p className="job-company">
                  {job.company} <span className="job-place">· {job.place}</span>
                </p>
                <ul className="job-bullets">
                  {job.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
                <ul className="chips chips-sm">
                  {meta.tags.map((tag) => (
                    <li key={tag} className="chip">{tag}</li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
