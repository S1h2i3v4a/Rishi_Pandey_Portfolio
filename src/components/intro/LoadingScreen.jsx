import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ progress = 0 }) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    const p = el.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeInOut' } }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: '#03050a',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 'clamp(1.5rem, 4vw, 3.25rem)',
      }}
      role="status"
      aria-label="Loading Coastal Metropolis"
    >
      {/* Full-screen continuous opening video — plays forward without looping until 100% ready */}
      <video
        ref={videoRef}
        src="/assets/portfolio-intro.mp4"
        poster="/sequence/hero_poster.webp"
        autoPlay
        muted
        playsInline
        preload="auto"
        onError={(e) => {
          if (!e.currentTarget.src.endsWith('car-loading.mp4')) {
            e.currentTarget.src = '/assets/intro/car-loading.mp4';
          }
        }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Ultra-light bottom-left edge feathering so floating loading text stays crisp */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(3,5,10,0.08) 0%, rgba(3,5,10,0) 55%, rgba(3,5,10,0.62) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '420px' }} className="float-type">
        <div
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.68rem',
            letterSpacing: '0.24em',
            color: 'var(--cyan)',
            marginBottom: '0.4rem',
          }}
        >
          ENTERING VICE BAY • {clamped}%
        </div>

        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
            letterSpacing: '0.07em',
            lineHeight: 0.92,
            color: '#ffffff',
          }}
        >
          RISHI PANDEY
        </div>

        <div
          style={{
            width: 'min(340px, 82vw)',
            height: '2.5px',
            background: 'rgba(248, 250, 252, 0.2)',
            overflow: 'hidden',
            marginTop: '0.9rem',
          }}
        >
          <motion.div
            animate={{ width: `${clamped}%` }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #22d3ee, #a855f7, #ff7955)',
              boxShadow: '0 0 14px rgba(34, 211, 238, 0.75)',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
