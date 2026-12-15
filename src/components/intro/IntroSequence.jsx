import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, SkipForward, Volume2, VolumeX } from 'lucide-react';
import CinematicVideo from './CinematicVideo';
import { OWNER_PROFILE } from '../../data/portfolioData';

export default function IntroSequence({ onEnterWorld, onVideoReady }) {
  const [muted, setMuted] = useState(true);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.75, ease: 'easeInOut' } }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        overflow: 'hidden',
        background: '#080B18',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.25rem, 3vw, 2.5rem)',
      }}
      aria-label="Cinematic Portfolio Introduction"
    >
      {/* Background 51-second Vice Bay coastal intro video */}
      <CinematicVideo
        src={OWNER_PROFILE.introVideoUrl}
        poster={OWNER_PROFILE.introPosterUrl}
        muted={muted}
        onReady={onVideoReady}
      />

      {/* Atmospheric coastal sunset/night vignette overlays */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8, 11, 24, 0.78) 0%, rgba(8, 11, 24, 0.25) 45%, rgba(8, 11, 24, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 70%, rgba(155, 77, 255, 0.22), transparent 55%), radial-gradient(circle at 82% 25%, rgba(255, 121, 85, 0.16), transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top HUD bar */}
      <header
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: 'var(--electric-cyan)',
              boxShadow: '0 0 12px var(--electric-cyan)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.74rem',
              letterSpacing: '0.2em',
              color: 'var(--soft-white)',
            }}
          >
            VICE BAY METROPOLIS // 2026
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="hud-pill-btn"
            aria-label={muted ? 'Unmute intro video' : 'Mute intro video'}
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            <span>{muted ? 'MUTED' : 'SOUND ON'}</span>
          </button>

          <button
            type="button"
            onClick={onEnterWorld}
            className="hud-pill-btn"
            aria-label="Skip intro and enter 3D city"
          >
            <span>SKIP INTRO</span>
            <SkipForward size={14} />
          </button>
        </div>
      </header>

      {/* Center / Bottom Hero Typography & CTAs */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '760px',
          marginTop: 'auto',
          marginBottom: 'clamp(1rem, 4vh, 3rem)',
        }}
      >
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '999px',
              border: '1px solid rgba(255, 56, 184, 0.45)',
              background: 'rgba(255, 56, 184, 0.12)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.68rem',
              letterSpacing: '0.2em',
              color: '#ffd6ef',
              marginBottom: '1rem',
            }}
          >
            OPEN-WORLD DEVELOPER EXPERIENCE
          </div>

          <h1
            className="sunset-gradient-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.6rem, 10vw, 7.2rem)',
              lineHeight: 0.9,
              letterSpacing: '0.06em',
              margin: 0,
              textShadow: '0 10px 40px rgba(0, 0, 0, 0.65)',
            }}
          >
            {OWNER_PROFILE.name.toUpperCase()}
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: 'clamp(1rem, 2.3vw, 1.45rem)',
              letterSpacing: '0.22em',
              color: 'var(--electric-cyan)',
              margin: '0.65rem 0 0.35rem',
              fontWeight: 700,
            }}
          >
            {OWNER_PROFILE.title.toUpperCase()}
          </p>

          <p
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: 'clamp(0.75rem, 1.4vw, 0.92rem)',
              letterSpacing: '0.34em',
              color: 'var(--soft-white)',
              opacity: 0.86,
              margin: '0 0 1.85rem',
            }}
          >
            {OWNER_PROFILE.tagline}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
            <button type="button" onClick={onEnterWorld} className="btn-primary-glow">
              <span>ENTER THE WORLD</span>
              <ArrowRight size={16} />
            </button>

            <a
              href={OWNER_PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-glass"
            >
              <FileText size={16} />
              <span>VIEW RESUME</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom subtle telemetry strip */}
      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          borderTop: '1px solid rgba(245, 245, 250, 0.14)',
          paddingTop: '0.85rem',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>{OWNER_PROFILE.location}</span>
        <span style={{ fontFamily: 'var(--font-hud)', fontSize: '0.68rem', letterSpacing: '0.16em' }}>
          5 INTERACTIVE DISTRICTS • REAL-TIME 3D CITY
        </span>
      </footer>
    </motion.section>
  );
}
