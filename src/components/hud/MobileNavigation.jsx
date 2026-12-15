import React from 'react';
import { CITY_DESTINATIONS } from '../../data/portfolioData';

export default function MobileNavigation({ activeDestination, onSelectDestination }) {
  return (
    <nav
      aria-label="Mobile Destination Navigation"
      className="mobile-bottom-nav hud-panel"
      style={{
        position: 'fixed',
        bottom: '0.75rem',
        left: '0.75rem',
        right: '0.75rem',
        zIndex: 45,
        borderRadius: '999px',
        padding: '0.45rem 0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '0.25rem',
      }}
    >
      {CITY_DESTINATIONS.filter((d) => d.id !== 'overview').map((dest) => {
        const active = activeDestination === dest.id;
        return (
          <button
            key={dest.id}
            type="button"
            onClick={() => onSelectDestination(dest.id)}
            style={{
              flex: 1,
              border: 'none',
              borderRadius: '999px',
              padding: '0.55rem 0.35rem',
              background: active ? 'rgba(0, 217, 255, 0.2)' : 'transparent',
              color: active ? '#F5F5FA' : 'rgba(245, 245, 250, 0.68)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.58rem',
              letterSpacing: '0.08em',
              cursor: 'pointer',
            }}
          >
            {dest.label}
          </button>
        );
      })}
    </nav>
  );
}
