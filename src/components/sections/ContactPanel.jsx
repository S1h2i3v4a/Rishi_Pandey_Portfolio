import React from 'react';
import { motion } from 'framer-motion';
import { FileDown, Github, Linkedin, Mail, Phone, Sparkles } from 'lucide-react';
import { OWNER_PROFILE } from '../../data/portfolioData';
import ContactForm from './ContactForm';

export default function ContactPanel() {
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
            color: 'var(--sunset-orange)',
          }}
        >
          <Sparkles size={15} />
          <span>LOCATION 05 // SUNSET ROOFTOP LOUNGE</span>
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            margin: '0.25rem 0 0',
            letterSpacing: '0.06em',
          }}
        >
          CONNECT WITH RISHI PANDEY
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
          alignItems: 'start',
        }}
      >
        {/* Direct verified contact channels */}
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <a
            href={`mailto:${OWNER_PROFILE.email}`}
            className="hud-panel"
            style={{
              padding: '0.95rem 1rem',
              borderRadius: '14px',
              textDecoration: 'none',
              color: 'var(--soft-white)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
            }}
          >
            <Mail size={18} color="#00D9FF" />
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-hud)' }}>EMAIL</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{OWNER_PROFILE.email}</div>
            </div>
          </a>

          <a
            href={`tel:${OWNER_PROFILE.phone.replace(/\s+/g, '')}`}
            className="hud-panel"
            style={{
              padding: '0.95rem 1rem',
              borderRadius: '14px',
              textDecoration: 'none',
              color: 'var(--soft-white)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
            }}
          >
            <Phone size={18} color="#FF7955" />
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-hud)' }}>PHONE</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{OWNER_PROFILE.phone}</div>
            </div>
          </a>

          <a
            href={OWNER_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hud-panel"
            style={{
              padding: '0.95rem 1rem',
              borderRadius: '14px',
              textDecoration: 'none',
              color: 'var(--soft-white)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
            }}
          >
            <Github size={18} color="#9B4DFF" />
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-hud)' }}>GITHUB</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{OWNER_PROFILE.githubHandle}</div>
            </div>
          </a>

          <a
            href={OWNER_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hud-panel"
            style={{
              padding: '0.95rem 1rem',
              borderRadius: '14px',
              textDecoration: 'none',
              color: 'var(--soft-white)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
            }}
          >
            <Linkedin size={18} color="#00D9FF" />
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-hud)' }}>LINKEDIN</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{OWNER_PROFILE.linkedinHandle}</div>
            </div>
          </a>

          <a
            href={OWNER_PROFILE.resumeUrl}
            download="Rishi-Pandey-Resume.pdf"
            className="btn-secondary-glass"
            style={{ width: '100%' }}
          >
            <FileDown size={16} />
            <span>DOWNLOAD RESUME (PDF)</span>
          </a>
        </div>

        {/* Contact Form */}
        <div
          style={{
            padding: '1.2rem',
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 121, 85, 0.24)',
          }}
        >
          <ContactForm />
        </div>
      </div>
    </motion.div>
  );
}
