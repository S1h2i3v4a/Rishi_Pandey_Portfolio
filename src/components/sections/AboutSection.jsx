import React from 'react';
import { FileText, MapPin } from 'lucide-react';
import { EDUCATION_ITEMS, OWNER_PROFILE } from '../../data/portfolioData';
import ReturnCoreButton from '../layout/ReturnCoreButton';

export default function AboutSection({ onReturnToCore }) {
  return (
    <section
      id="about"
      aria-label="About Rishi Pandey"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '6rem clamp(1.25rem, 4vw, 3.5rem)',
      }}
    >
      <div
        className="text-scrim-left float-type"
        style={{
          maxWidth: '580px',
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
            marginBottom: '0.85rem',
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
            01 // ABOUT ME — IDENTITY TOWER
          </span>
          <ReturnCoreButton onClick={onReturnToCore} />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
            margin: '0 0 0.5rem',
            letterSpacing: '0.06em',
            lineHeight: 0.95,
          }}
        >
          ENGINEERING FULL-STACK & AI SYSTEMS
        </h2>

        <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, fontSize: '0.98rem', margin: '0 0 1.2rem' }}>
          {OWNER_PROFILE.objective}
        </p>

        <blockquote
          style={{
            margin: '0 0 1.35rem',
            paddingLeft: '0.95rem',
            borderLeft: '2px solid var(--cyan)',
            color: '#e2e8f0',
            fontSize: '0.94rem',
            lineHeight: 1.6,
          }}
        >
          {OWNER_PROFILE.philosophy}
        </blockquote>

        {/* Hairline academic credentials list — no dark boxes */}
        <div style={{ borderTop: '1px solid rgba(248, 250, 252, 0.16)' }}>
          {EDUCATION_ITEMS.map((edu) => (
            <div
              key={edu.id}
              style={{
                padding: '0.75rem 0',
                borderBottom: '1px solid rgba(248, 250, 252, 0.14)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{edu.institution}</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>{edu.degree}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.7rem', color: 'var(--cyan)' }}>
                  {edu.score}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{edu.period}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
            <MapPin size={14} color="#ff7955" />
            {OWNER_PROFILE.location}
          </span>
          <a
            href={OWNER_PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-pill-btn"
          >
            <FileText size={14} />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
