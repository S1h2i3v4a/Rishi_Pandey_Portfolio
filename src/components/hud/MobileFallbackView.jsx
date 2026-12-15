import React from 'react';
import { MapPin } from 'lucide-react';
import { CITY_DESTINATIONS } from '../../data/portfolioData';

export default function MobileFallbackView({
  activeDestination,
  onSelectDestination,
  isWebGLFallback = false,
}) {
  const destinations = CITY_DESTINATIONS.filter((d) => d.id !== 'overview');

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10,
        background: '#080B18',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '5rem 1.25rem 5.5rem',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 'min(980px, 100%)',
          height: 'min(540px, 66vh)',
          minHeight: '340px',
          borderRadius: '22px',
          overflow: 'hidden',
          border: '1px solid rgba(0, 217, 255, 0.35)',
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.7)',
        }}
      >
        <img
          src="/assets/intro/city-overview.jpg"
          alt="Interactive 2D Vice Bay city map"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: 'brightness(0.75) saturate(1.1)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(8,11,24,0.45) 0%, rgba(8,11,24,0.18) 50%, rgba(8,11,24,0.72) 100%)',
          }}
        />

        {isWebGLFallback && (
          <div
            style={{
              position: 'absolute',
              top: '0.9rem',
              left: '0.9rem',
              padding: '0.4rem 0.75rem',
              borderRadius: '999px',
              background: 'rgba(8, 11, 24, 0.85)',
              border: '1px solid rgba(255, 121, 85, 0.45)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.62rem',
              letterSpacing: '0.12em',
              color: '#ffb37e',
            }}
          >
            2D INTERACTIVE COASTAL MAP MODE
          </div>
        )}

        {destinations.map((dest) => {
          const active = activeDestination === dest.id;
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelectDestination(dest.id)}
              className={`hud-pill-btn ${active ? 'active' : ''}`}
              style={{
                position: 'absolute',
                left: `${dest.mapCoords.x}%`,
                top: `${dest.mapCoords.y}%`,
                transform: 'translate(-50%, -50%)',
                borderColor: dest.color,
                background: 'rgba(8, 11, 24, 0.88)',
                boxShadow: `0 0 18px ${dest.color}55`,
                whiteSpace: 'nowrap',
              }}
            >
              <MapPin size={13} color={dest.color} />
              <span>{dest.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
