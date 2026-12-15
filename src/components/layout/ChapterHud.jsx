import React from 'react';
import { CHAPTER_STEPS } from '../../data/portfolioData';

export default function ChapterHud({ activeChapterId, appState, visible = true, onNavigateSection }) {
  return (
    <aside
      aria-label="Story Chapters"
      aria-hidden={!visible}
      className="chapter-hud-rail float-type"
      style={{
        position: 'fixed',
        right: 'clamp(0.75rem, 2vw, 1.5rem)',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 25,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.55rem',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.25s ease, visibility 0.25s ease',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-hud)',
          fontSize: '0.56rem',
          letterSpacing: '0.18em',
          color: 'var(--cyan)',
          marginBottom: '0.2rem',
        }}
      >
        {appState.replace('_', ' ')}
      </div>

      {CHAPTER_STEPS.map((step) => {
        const active = activeChapterId === step.id;
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => onNavigateSection(step.id)}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '0.15rem 0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: active ? '#ffffff' : 'rgba(248, 250, 252, 0.45)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.58rem',
              letterSpacing: '0.14em',
            }}
          >
            <span style={{ opacity: active ? 1 : 0.72 }}>{step.label}</span>
            <span
              style={{
                width: active ? 22 : 10,
                height: '1.5px',
                background: active ? 'var(--cyan)' : 'rgba(248, 250, 252, 0.35)',
                transition: 'width 0.22s ease, background 0.22s ease',
              }}
            />
          </button>
        );
      })}
    </aside>
  );
}
