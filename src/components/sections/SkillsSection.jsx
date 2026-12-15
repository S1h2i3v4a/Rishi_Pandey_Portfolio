import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import ReturnCoreButton from '../layout/ReturnCoreButton';

export default function SkillsSection({ onReturnToCore }) {
  const [activeCatId, setActiveCatId] = useState(SKILL_CATEGORIES[0].id);
  const category = SKILL_CATEGORIES.find((c) => c.id === activeCatId) || SKILL_CATEGORIES[0];
  const [activeSkill, setActiveSkill] = useState(category.skills[0]);

  const handleCat = (cat) => {
    setActiveCatId(cat.id);
    setActiveSkill(cat.skills[0]);
  };

  return (
    <section
      id="skills"
      aria-label="Skills Universe"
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
          maxWidth: '600px',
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
              color: 'var(--violet)',
            }}
          >
            02 // SKILLS UNIVERSE — TECH SPIRE
          </span>
          <ReturnCoreButton onClick={onReturnToCore} />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            margin: '0 0 0.9rem',
            letterSpacing: '0.06em',
            lineHeight: 0.95,
          }}
        >
          VERIFIED STACK & ARCHITECTURE
        </h2>

        {/* Minimal transparent category tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
          {SKILL_CATEGORIES.map((cat) => {
            const active = cat.id === category.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCat(cat)}
                className="min-pill-btn"
                style={{
                  padding: '0.38rem 0.78rem',
                  fontSize: '0.62rem',
                  borderColor: active ? 'var(--cyan)' : 'rgba(248, 250, 252, 0.22)',
                  color: active ? 'var(--cyan)' : 'var(--soft-white)',
                }}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
          {category.summary}
        </p>

        {/* Hairline clickable skill list — NO opaque cards */}
        <div style={{ borderTop: '1px solid rgba(248, 250, 252, 0.16)' }}>
          {category.skills.map((sk) => {
            const selected = activeSkill?.name === sk.name;
            return (
              <button
                key={sk.name}
                type="button"
                onClick={() => setActiveSkill(sk)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(248, 250, 252, 0.14)',
                  borderLeft: selected ? '2px solid var(--cyan)' : '2px solid transparent',
                  padding: '0.72rem 0.75rem',
                  color: 'var(--soft-white)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '1rem',
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '0.98rem', color: selected ? 'var(--cyan)' : '#fff' }}>
                  {sk.name}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{sk.role}</span>
              </button>
            );
          })}
        </div>

        {activeSkill && (
          <div
            style={{
              marginTop: '1rem',
              paddingLeft: '0.9rem',
              borderLeft: '2px solid var(--violet)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.66rem',
                letterSpacing: '0.16em',
                color: 'var(--violet)',
              }}
            >
              {activeSkill.name.toUpperCase()} — APPLIED EXPERIENCE
            </div>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.9rem', lineHeight: 1.55, color: '#e2e8f0' }}>
              {activeSkill.usage}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
