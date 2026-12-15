import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../../data/portfolioData';

export default function ExperiencePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'grid', gap: '1.35rem' }}
    >
      <div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontFamily: 'var(--font-hud)',
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            color: 'var(--hot-pink)',
          }}
        >
          <Award size={15} />
          <span>LOCATION 04 // INNOVATION CENTER</span>
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            margin: '0.25rem 0 0',
            letterSpacing: '0.06em',
          }}
        >
          INTERNSHIPS, CERTIFICATIONS & MILESTONES
        </h2>
      </div>

      <div
        style={{
          position: 'relative',
          paddingLeft: '1.5rem',
          borderLeft: '2px solid rgba(255, 56, 184, 0.38)',
          display: 'grid',
          gap: '1rem',
        }}
      >
        {EXPERIENCE_TIMELINE.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.05 }}
            style={{
              position: 'relative',
              padding: '1rem 1.15rem',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.035)',
              border: '1px solid rgba(255, 56, 184, 0.22)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-1.95rem',
                top: '1.2rem',
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: item.type === 'Internship' ? '#00D9FF' : '#FF38B8',
                boxShadow: '0 0 14px rgba(255, 56, 184, 0.8)',
              }}
            />

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                marginBottom: '0.35rem',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.14em',
                  color: item.type === 'Internship' ? 'var(--electric-cyan)' : 'var(--hot-pink)',
                  textTransform: 'uppercase',
                }}
              >
                <Briefcase size={12} />
                {item.type}
              </span>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.68rem',
                  color: 'var(--sunset-orange)',
                }}
              >
                <Calendar size={12} />
                {item.period}
              </span>
            </div>

            <h3 style={{ margin: '0 0 0.2rem', fontSize: '1.05rem' }}>{item.title}</h3>
            <div style={{ fontSize: '0.84rem', color: 'var(--electric-cyan)', marginBottom: '0.5rem' }}>
              {item.organization}
            </div>

            <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.55 }}>
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
