import React from 'react';
import { Layers, RotateCcw, FileText, ArrowDown } from 'lucide-react';
import { OWNER_PROFILE } from '../../data/portfolioData';

export default function HeroSection({
  appState,
  onToggleExplore,
  onNavigateSection,
}) {
  const isTransitioning =
    appState === 'EXPLODING' || appState === 'REASSEMBLY' || appState === 'CINEMATIC_ZOOM';
  const isExploded = appState === 'EXPLODED_INTERACTIVE';

  const buttonLabel =
    appState === 'EXPLODING'
      ? 'Exploring...'
      : appState === 'REASSEMBLY'
        ? 'Reassembling...'
        : isExploded
          ? 'Reassemble'
          : 'Explore Layers';

  return (
    <section
      id="hero"
      aria-label="Hero Arrival"
      className="hero-section-root"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '6.5rem clamp(1.25rem, 4vw, 3.5rem) 2.25rem',
        pointerEvents: 'none',
      }}
    >
      {/* Floating Hero Typography in lower-left coastal lane so city building hotspots stay 100% clear */}
      <div
        className="text-scrim-left hero-column"
        style={{
          maxWidth: '390px',
          padding: '1rem 1.75rem 1rem 0',
          pointerEvents: 'auto',
          marginBottom: '1.15rem',
        }}
      >
        <div
          className="float-type"
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.68rem',
            letterSpacing: '0.24em',
            color: 'var(--cyan)',
            marginBottom: '0.55rem',
          }}
        >
          VICE BAY METROPOLIS • 2026
        </div>

        <h1
          className="float-type"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3.2rem, 7vw, 5.4rem)',
            lineHeight: 0.9,
            letterSpacing: '0.06em',
            margin: 0,
            color: '#ffffff',
          }}
        >
          {OWNER_PROFILE.name.toUpperCase()}
        </h1>

        <p
          className="float-type"
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: 'clamp(0.82rem, 1.4vw, 1.05rem)',
            letterSpacing: '0.2em',
            color: 'var(--cyan)',
            margin: '0.55rem 0 0.35rem',
          }}
        >
          {OWNER_PROFILE.title.toUpperCase()}
        </p>

        <p
          className="float-type"
          style={{
            fontSize: '0.94rem',
            lineHeight: 1.55,
            color: 'var(--text-muted)',
            margin: '0 0 1.25rem',
            maxWidth: '40ch',
          }}
        >
          {isExploded
            ? 'Click any illuminated city landmark text directly in the scene to zoom in and enter that district, or scroll to explore.'
            : OWNER_PROFILE.tagline}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
          <button
            type="button"
            disabled={isTransitioning}
            onClick={onToggleExplore}
            className="min-pill-btn"
          >
            {isExploded ? <RotateCcw size={14} /> : <Layers size={14} />}
            <span>{buttonLabel}</span>
          </button>

          <a
            href={OWNER_PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-pill-btn min-pill-secondary"
          >
            <FileText size={14} />
            <span>View Resume</span>
          </a>
        </div>

        {/* Accessible quick-jump / fallback strip */}
        <div
          className="float-type"
          style={{
            marginTop: '1.1rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            fontFamily: 'var(--font-hud)',
            fontSize: '0.62rem',
            letterSpacing: '0.14em',
            color: 'rgba(248, 250, 252, 0.7)',
          }}
        >
          <button
            type="button"
            onClick={() => onNavigateSection('about')}
            style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
          >
            01 ABOUT
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('skills')}
            style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
          >
            02 SKILLS
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('projects')}
            style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
          >
            03 PROJECTS
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
          >
            04 CONTACT
          </button>
        </div>
      </div>

      {/* Bottom scroll prompt */}
      <div
        className="float-type"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
          fontFamily: 'var(--font-hud)',
          fontSize: '0.64rem',
          letterSpacing: '0.18em',
          color: 'rgba(248, 250, 252, 0.72)',
          pointerEvents: 'none',
        }}
      >
        <ArrowDown size={13} color="#22d3ee" />
        <span>SCROLL TO EXPLORE COASTAL JOURNEY</span>
      </div>
    </section>
  );
}
