import React from 'react';

/**
 * Transparent clickable hit-areas aligned tightly onto the building text
 * rendered inside Frame 1200 (ABOUT ME, SKILLS, PROJECTS, CONTACT).
 */
export default function HotspotOverlay({
  hotspots,
  visible,
  hoveredId,
  onHover,
  onSelect,
}) {
  return (
    <div
      aria-hidden={!visible}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 18,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transition: 'opacity 0.24s ease, visibility 0.24s ease',
      }}
    >
      {hotspots.map((spot) => {
        const isHovered = hoveredId === spot.id;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelect(spot)}
            onMouseEnter={() => onHover(spot.id)}
            onMouseLeave={() => onHover(null)}
            aria-label={`Zoom into ${spot.label} building`}
            title={`Click to zoom into ${spot.label}`}
            className={`frame-hotspot-btn ${isHovered ? 'is-hovered' : ''}`}
            style={{
              left: `${spot.x}px`,
              top: `${spot.y}px`,
              width: `${spot.hitWidth}px`,
              height: `${spot.hitHeight}px`,
              padding: 0,
              justifyContent: 'flex-end',
              pointerEvents: visible ? 'auto' : 'none',
            }}
          >
            <span
              className="frame-hotspot-ring"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                borderColor: isHovered ? '#ffffff' : `${spot.accent}cc`,
                boxShadow: isHovered
                  ? `0 0 22px ${spot.accent}, inset 0 0 10px ${spot.accent}55`
                  : `0 0 10px ${spot.accent}55`,
              }}
            />
            <span
              className="frame-hotspot-underline"
              style={{
                width: '72%',
                marginBottom: '-2px',
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
