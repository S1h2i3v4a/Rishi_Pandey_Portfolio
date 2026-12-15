import React from 'react';
import { FileText } from 'lucide-react';
import { OWNER_PROFILE } from '../../data/portfolioData';

export default function Navbar({ isScrolled, onReturnToCore, onNavigateSection }) {
  const links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        padding: '0.85rem clamp(1rem, 3vw, 2.5rem)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        background: isScrolled ? 'rgba(3, 5, 10, 0.8)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(248, 250, 252, 0.08)' : '1px solid transparent',
        transition: 'background 0.25s ease, border-color 0.25s ease',
      }}
    >
      <button
        type="button"
        onClick={onReturnToCore}
        className="float-type"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--soft-white)',
          cursor: 'pointer',
          padding: 0,
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
        }}
        aria-label="Home — Return to Core"
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: 'var(--cyan)',
            boxShadow: '0 0 12px var(--cyan)',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.82rem',
            fontWeight: 800,
            letterSpacing: '0.16em',
          }}
        >
          RISHI PANDEY
        </span>
      </button>

      <nav
        aria-label="Primary Navigation"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(0.65rem, 1.8vw, 1.45rem)',
          flexWrap: 'wrap',
          justifyContent: 'flex-end',
        }}
      >
        {links.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigateSection(item.id)}
            className="float-type nav-text-link"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(248, 250, 252, 0.86)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              padding: '0.25rem 0',
            }}
          >
            {item.label}
          </button>
        ))}

        <a
          href={OWNER_PROFILE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-pill-btn"
          style={{ padding: '0.4rem 0.85rem', fontSize: '0.64rem' }}
        >
          <FileText size={13} />
          <span>Resume</span>
        </a>
      </nav>
    </header>
  );
}
