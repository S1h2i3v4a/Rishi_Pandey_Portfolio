import React from 'react';
import { CITY_DESTINATIONS } from '../../data/portfolioData';

export default function MiniMap({ activeDestination, onSelectDestination }) {
  return (
    <div
      className="hud-panel"
      style={{
        width: '132px',
        height: '132px',
        borderRadius: '16px',
        position: 'relative',
        overflow: 'hidden',
        padding: '0.45rem',
      }}
      aria-label="Vice Bay City Minimap"
    >
      {/* Coastal grid & bay silhouette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 88%, rgba(0, 217, 255, 0.28), transparent 55%), linear-gradient(180deg, rgba(155, 77, 255, 0.08) 0%, rgba(0, 217, 255, 0.14) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: '22%',
          height: '2px',
          background: 'rgba(0, 217, 255, 0.45)',
        }}
      />

      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-hud)',
          fontSize: '0.52rem',
          letterSpacing: '0.16em',
          color: 'var(--text-muted)',
        }}
      >
        RADAR // BAY
      </span>

      {CITY_DESTINATIONS.filter((d) => d.id !== 'overview').map((dest) => {
        const active = activeDestination === dest.id;
        return (
          <button
            key={dest.id}
            type="button"
            onClick={() => onSelectDestination(dest.id)}
            title={`${dest.code} ${dest.buildingName}`}
            aria-label={`Jump to ${dest.buildingName}`}
            style={{
              position: 'absolute',
              left: `${dest.mapCoords.x}%`,
              top: `${dest.mapCoords.y}%`,
              transform: 'translate(-50%, -50%)',
              width: active ? 16 : 11,
              height: active ? 16 : 11,
              borderRadius: '50%',
              border: `2px solid ${dest.color}`,
              background: active ? dest.color : 'rgba(8, 11, 24, 0.9)',
              boxShadow: active ? `0 0 14px ${dest.color}` : 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.2s ease',
            }}
          />
        );
      })}
    </div>
  );
}
