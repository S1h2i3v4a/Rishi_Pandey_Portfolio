import React from 'react';

/**
 * Clickable transparent hit-areas aligned directly onto the floating
 * GITHUB, LINKEDIN, EMAIL, and INSTAGRAM hologram icons in Frame 1679.
 */
export default function SocialHologramOverlay({
  hotspots = [],
  visible = false,
  onEmailClick,
  onInstagramClick,
}) {
  return (
    <div
      aria-hidden={!visible}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 22,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transition: 'opacity 0.25s ease, visibility 0.25s ease',
      }}
    >
      {hotspots.map((spot) => {
        const commonStyle = {
          position: 'fixed',
          left: `${spot.x}px`,
          top: `${spot.y}px`,
          width: `${spot.hitWidth}px`,
          height: `${spot.hitHeight}px`,
          transform: 'translate(-50%, -50%)',
          borderRadius: '14px',
          border: `1px solid ${spot.accent}55`,
          background: 'transparent',
          cursor: 'pointer',
          pointerEvents: visible ? 'auto' : 'none',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
          display: 'block',
          padding: 0,
          textDecoration: 'none',
        };

        if (spot.href && spot.external) {
          return (
            <a
              key={spot.id}
              href={spot.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open Rishi Pandey ${spot.label}`}
              title={`Connect with Rishi on ${spot.label}`}
              className="social-holo-hit"
              style={commonStyle}
            />
          );
        }

        if (spot.href && !spot.external) {
          return (
            <a
              key={spot.id}
              href={spot.href}
              onClick={() => onEmailClick?.()}
              aria-label="Email Rishi Pandey"
              title="Email rishipandey7909@gmail.com"
              className="social-holo-hit"
              style={commonStyle}
            />
          );
        }

        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => onInstagramClick?.()}
            aria-label="Instagram connect notice"
            title="Connect with Rishi Pandey"
            className="social-holo-hit"
            style={commonStyle}
          />
        );
      })}
    </div>
  );
}
