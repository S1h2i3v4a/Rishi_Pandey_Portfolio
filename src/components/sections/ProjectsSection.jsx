import React, { useMemo, useState } from 'react';
import { Github } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import ReturnCoreButton from '../layout/ReturnCoreButton';

export default function ProjectsSection({ onReturnToCore }) {
  const [filter, setFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState(PROJECTS[0].id);

  const filtered = useMemo(() => {
    if (filter === 'ALL') return PROJECTS;
    if (filter === 'AI/ML') {
      return PROJECTS.filter((p) => /AI|ML|Deep Learning|NLP|FinTech|Analytics|Conversational/i.test(p.category));
    }
    return PROJECTS.filter((p) => /Flask|Full Stack|Database/i.test(p.category));
  }, [filter]);

  return (
    <section
      id="projects"
      aria-label="Projects Headquarters"
      style={{
        minHeight: '115vh',
        display: 'flex',
        alignItems: 'center',
        padding: '6rem clamp(1.25rem, 4vw, 3.5rem)',
      }}
    >
      <div
        className="text-scrim-left float-type"
        style={{
          maxWidth: '660px',
          width: '100%',
          padding: '1.25rem 2rem 1.25rem 0',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '0.75rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              color: 'var(--cyan)',
            }}
          >
            03 // PROJECTS HQ — DIGITAL EMPIRE
          </span>
          <ReturnCoreButton onClick={onReturnToCore} />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            margin: '0 0 0.85rem',
            letterSpacing: '0.06em',
            lineHeight: 0.95,
          }}
        >
          SHIPPED SYSTEMS & REPOSITORIES
        </h2>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {['ALL', 'AI/ML', 'WEB'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className="min-pill-btn"
              style={{
                padding: '0.35rem 0.78rem',
                fontSize: '0.62rem',
                borderColor: filter === tab ? 'var(--cyan)' : 'rgba(248, 250, 252, 0.22)',
                color: filter === tab ? 'var(--cyan)' : 'var(--soft-white)',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Hairline floating editorial project list — zero dark boxes */}
        <div style={{ borderTop: '1px solid rgba(248, 250, 252, 0.16)' }}>
          {filtered.map((project) => {
            const open = expandedId === project.id;
            return (
              <div
                key={project.id}
                style={{
                  borderBottom: '1px solid rgba(248, 250, 252, 0.14)',
                  borderLeft: open ? '2px solid var(--cyan)' : '2px solid transparent',
                  padding: '0.85rem 0 0.85rem 0.85rem',
                }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(open ? null : project.id)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    color: 'var(--soft-white)',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '0.85rem',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.62rem', color: 'var(--cyan)', letterSpacing: '0.14em' }}>
                      {project.category}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.15rem' }}>
                      {project.name}
                    </div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-hud)', fontSize: '0.68rem', color: 'var(--sunset-orange)' }}>
                    {project.year}
                  </span>
                </button>

                {open && (
                  <div style={{ marginTop: '0.7rem', display: 'grid', gap: '0.65rem' }}>
                    {project.screenshot && (
                      <img
                        src={project.screenshot}
                        alt={`${project.name} preview`}
                        loading="lazy"
                        style={{
                          width: '100%',
                          maxHeight: '190px',
                          objectFit: 'cover',
                          borderRadius: '8px',
                          border: '1px solid rgba(34, 211, 238, 0.3)',
                        }}
                      />
                    )}
                    <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.58, color: 'var(--text-muted)' }}>
                      {project.description}
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', lineHeight: 1.5, color: '#e2e8f0' }}>
                      {project.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            fontSize: '0.72rem',
                            padding: '0.18rem 0.52rem',
                            borderRadius: '999px',
                            border: '1px solid rgba(168, 85, 247, 0.4)',
                            color: '#e9d5ff',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-pill-btn"
                          style={{ marginLeft: 'auto', padding: '0.35rem 0.78rem', fontSize: '0.62rem' }}
                        >
                          <Github size={13} />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
