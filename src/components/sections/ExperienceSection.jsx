import React from 'react';
import { EXPERIENCE_TIMELINE } from '../../data/portfolioData';
import ReturnCoreButton from '../layout/ReturnCoreButton';

export default function ExperienceSection({ onReturnToCore }) {
  return (
    <section
      id="experience"
      aria-label="Experience and Certifications"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '6rem clamp(1.25rem, 4vw, 3.5rem)',
      }}
    >
      <div
        className="text-scrim-right float-type"
        style={{
          maxWidth: '610px',
          width: '100%',
          padding: '1.25rem 0 1.25rem 2rem',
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
              color: 'var(--sunset-orange)',
            }}
          >
            04 // EXPERIENCE & CERTIFICATIONS
          </span>
          <ReturnCoreButton onClick={onReturnToCore} />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            margin: '0 0 1rem',
            letterSpacing: '0.06em',
            lineHeight: 0.95,
          }}
        >
          INTERNSHIPS & MILESTONES
        </h2>

        <div
          style={{
            paddingLeft: '1.1rem',
            borderLeft: '2px solid rgba(34, 211, 238, 0.45)',
            display: 'grid',
            gap: '1rem',
          }}
        >
          {EXPERIENCE_TIMELINE.map((item) => (
            <div
              key={item.id}
              style={{
                paddingBottom: '0.85rem',
                borderBottom: '1px solid rgba(248, 250, 252, 0.12)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.14em',
                }}
              >
                <span style={{ color: 'var(--cyan)' }}>{item.type.toUpperCase()}</span>
                <span style={{ color: 'var(--sunset-orange)' }}>{item.period}</span>
              </div>
              <h3 style={{ margin: '0.25rem 0 0.15rem', fontSize: '1.04rem' }}>{item.title}</h3>
              <div style={{ fontSize: '0.84rem', color: 'var(--electric-blue)', marginBottom: '0.35rem' }}>
                {item.organization}
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
