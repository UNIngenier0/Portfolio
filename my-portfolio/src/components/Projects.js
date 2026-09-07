import { useMemo, useState } from 'react';
import Section from './Section';
import { useLang } from '../i18n/LanguageContext';
import { categories, projectsMeta } from '../i18n/content';
import { ArrowIcon, GithubIcon } from './Icons';

export default function Projects() {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');

  const visible = useMemo(
    () => (filter === 'all' ? projectsMeta : projectsMeta.filter((p) => p.category.includes(filter))),
    [filter]
  );

  return (
    <Section id="projects" kicker={t.projects.kicker} title={t.projects.title} lead={t.projects.lead}>
      <div className="filters" role="tablist" aria-label={t.projects.title}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            className={`filter ${filter === cat ? 'is-active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {t.projects.filters[cat]}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">{t.projects.empty}</p>
      ) : (
        <div className="projects-grid">
          {visible.map((meta) => {
            const project = t.projects.items[meta.id];
            return (
              <article
                key={meta.id}
                className={`card project-card accent-${meta.accent} ${meta.featured ? 'is-featured' : ''}`}
              >
                {meta.featured && <span className="ribbon">{t.projects.featuredLabel}</span>}

                <header className="project-head">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </header>

                <p className="project-desc">{project.desc}</p>

                <ul className="chips chips-sm">
                  {meta.tags.map((tag) => (
                    <li key={tag} className="chip">{tag}</li>
                  ))}
                </ul>

                <footer className="project-foot">
                  {meta.repo ? (
                    <a className="project-link" href={meta.repo} target="_blank" rel="noreferrer">
                      <GithubIcon /> {t.projects.repoLabel} <ArrowIcon className="link-arrow" />
                    </a>
                  ) : (
                    <span className="project-link is-muted">{t.projects.privateLabel}</span>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </Section>
  );
}
