import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles, Compass, FileText } from 'lucide-react';
import { EDUCATION_ITEMS, OWNER_PROFILE } from '../../data/portfolioData';

export default function AboutPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'grid', gap: '1.5rem' }}
    >
      {/* Hero Identity Card */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.4rem',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: '18px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 121, 85, 0.35)',
            aspectRatio: '16 / 10',
          }}
        >
          <img
            src={OWNER_PROFILE.portraitUrl}
            alt="Rishi Pandey standing beside a sports car overlooking Vice Bay skyline"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 40%, rgba(8,11,24,0.88) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '0.85rem',
              left: '1rem',
              right: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                color: '#FF7955',
              }}
            >
              DISTRICT 01 // IDENTITY TOWER
            </span>
          </div>
        </div>

        <div>
          <h2
            className="sunset-gradient-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4vw, 3.1rem)',
              margin: 0,
              letterSpacing: '0.06em',
              lineHeight: 0.95,
            }}
          >
            {OWNER_PROFILE.name.toUpperCase()}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.84rem',
              letterSpacing: '0.16em',
              color: 'var(--electric-cyan)',
              margin: '0.45rem 0 0.85rem',
            }}
          >
            {OWNER_PROFILE.title.toUpperCase()} • {OWNER_PROFILE.subtitle.toUpperCase()}
          </p>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, margin: '0 0 1rem' }}>
            {OWNER_PROFILE.objective}
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.85rem',
                color: 'var(--soft-white)',
              }}
            >
              <MapPin size={15} color="#FF7955" />
              {OWNER_PROFILE.location}
            </span>
            <a
              href={OWNER_PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-glass"
              style={{ padding: '0.55rem 1.1rem', fontSize: '0.7rem' }}
            >
              <FileText size={14} />
              <span>DOWNLOAD RESUME</span>
            </a>
          </div>
        </div>
      </div>

      {/* Developer Philosophy & Career Interests */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
        }}
      >
        <div
          style={{
            padding: '1.15rem',
            borderRadius: '14px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.74rem',
              letterSpacing: '0.14em',
              color: 'var(--electric-cyan)',
              marginBottom: '0.6rem',
            }}
          >
            <Sparkles size={15} />
            <span>DEVELOPER PHILOSOPHY</span>
          </div>
          <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.92rem' }}>
            {OWNER_PROFILE.philosophy}
          </p>
        </div>

        <div
          style={{
            padding: '1.15rem',
            borderRadius: '14px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.74rem',
              letterSpacing: '0.14em',
              color: 'var(--neon-purple)',
              marginBottom: '0.6rem',
            }}
          >
            <Compass size={15} />
            <span>CAREER INTERESTS</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.65, fontSize: '0.9rem' }}>
            {OWNER_PROFILE.interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Education */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: 'var(--font-hud)',
            fontSize: '0.76rem',
            letterSpacing: '0.16em',
            color: '#FF7955',
            marginBottom: '0.85rem',
          }}
        >
          <GraduationCap size={16} />
          <span>ACADEMIC CREDENTIALS</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.85rem',
          }}
        >
          {EDUCATION_ITEMS.map((edu) => (
            <div
              key={edu.id}
              style={{
                padding: '1rem',
                borderRadius: '14px',
                background: 'rgba(255, 121, 85, 0.06)',
                border: '1px solid rgba(255, 121, 85, 0.22)',
              }}
            >
              <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-hud)', color: '#FF7955' }}>
                {edu.period}
              </div>
              <h3 style={{ margin: '0.35rem 0 0.25rem', fontSize: '1rem' }}>{edu.institution}</h3>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{edu.degree}</div>
              <div
                style={{
                  marginTop: '0.55rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'var(--electric-cyan)',
                }}
              >
                {edu.score}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
