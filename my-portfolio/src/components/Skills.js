import Section from './Section';
import { useLang } from '../i18n/LanguageContext';
import { skillGroups } from '../i18n/content';

export default function Skills() {
  const { t } = useLang();

  return (
    <Section id="skills" kicker={t.skills.kicker} title={t.skills.title} lead={t.skills.lead}>
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const meta = t.skills.groups[group.id];
          return (
            <article key={group.id} className={`card skill-card accent-${index}`}>
              <h3>{meta.name}</h3>
              <p className="skill-desc">{meta.desc}</p>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item} className="chip">{item}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
