import React from 'react';
import { Compass, Maximize2, Minimize2, RotateCcw, Volume2, VolumeX, Map } from 'lucide-react';
import { CITY_DESTINATIONS, OWNER_PROFILE } from '../../data/portfolioData';
import MiniMap from './MiniMap';

export default function NavigationHUD({
  activeDestination,
  onSelectDestination,
  onResetCamera,
  isAudioOn,
  onToggleAudio,
  isFullscreen,
  onToggleFullscreen,
  show2DMap,
  onToggle2DMap,
}) {
  const currentDest =
    CITY_DESTINATIONS.find((d) => d.id === activeDestination) || CITY_DESTINATIONS[0];

  const navDestinations = CITY_DESTINATIONS.filter((d) => d.id !== 'overview');

  return (
    <>
      {/* Top Bar: Top-left Brand + Top-right Destination Nav */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 35,
          padding: '1rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          pointerEvents: 'none',
        }}
      >
        <button
          type="button"
          onClick={() => onSelectDestination('overview')}
          style={{
            pointerEvents: 'auto',
            background: 'rgba(8, 11, 24, 0.72)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(245, 245, 250, 0.14)',
            borderRadius: '999px',
            padding: '0.5rem 1.05rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.7rem',
            cursor: 'pointer',
            color: 'var(--soft-white)',
          }}
          aria-label="Return to Vice Bay Skyline overview"
        >
          <img
            src={OWNER_PROFILE.avatarUrl}
            alt="Rishi Pandey avatar"
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '1.5px solid var(--electric-cyan)',
            }}
          />
          <div style={{ textAlign: 'left', lineHeight: 1.1 }}>
            <div
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
              }}
            >
              RISHI PANDEY
            </div>
            <div
              style={{
                fontSize: '0.62rem',
                color: 'var(--electric-cyan)',
                letterSpacing: '0.14em',
                fontFamily: 'var(--font-hud)',
              }}
            >
              FULL STACK DEV
            </div>
          </div>
        </button>

        {/* Desktop top-right destination pills */}
        <nav
          aria-label="City Destinations"
          className="desktop-hud-nav"
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
          }}
        >
          {navDestinations.map((dest) => {
            const isActive = activeDestination === dest.id;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest.id)}
                className={`hud-pill-btn ${isActive ? 'active' : ''}`}
                style={{
                  borderColor: isActive ? dest.color : undefined,
                }}
              >
                <span style={{ color: dest.color }}>{dest.code}</span>
                <span>{dest.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Bottom-left: Location Status + MiniMap */}
      <aside
        className="desktop-hud-bottom-left"
        style={{
          position: 'fixed',
          bottom: '1.25rem',
          left: '1.5rem',
          zIndex: 35,
          display: 'flex',
          alignItems: 'flex-end',
          gap: '0.9rem',
          pointerEvents: 'none',
        }}
      >
        <div style={{ pointerEvents: 'auto' }}>
          <MiniMap
            activeDestination={activeDestination}
            onSelectDestination={onSelectDestination}
          />
        </div>

        <div
          className="hud-panel"
          style={{
            pointerEvents: 'auto',
            padding: '0.7rem 1rem',
            borderRadius: '14px',
            minWidth: '215px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.62rem',
              letterSpacing: '0.18em',
              color: currentDest.color,
            }}
          >
            <Compass size={13} />
            <span>CITY EXPLORATION // {currentDest.code}</span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.86rem',
              fontWeight: 700,
              marginTop: '0.22rem',
              letterSpacing: '0.06em',
            }}
          >
            {currentDest.buildingName}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            Click buildings or use 01–05 nav
          </div>
        </div>
      </aside>

      {/* Bottom-right: Sound, Map Mode, Fullscreen, Camera Reset */}
      <div
        className="desktop-hud-bottom-right"
        style={{
          position: 'fixed',
          bottom: '1.25rem',
          right: '1.5rem',
          zIndex: 35,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          onClick={onToggle2DMap}
          className={`hud-pill-btn ${show2DMap ? 'active' : ''}`}
          aria-label={show2DMap ? 'Switch to 3D City view' : 'Switch to 2D Map view'}
          title={show2DMap ? 'Switch to 3D City' : 'Switch to 2D Map'}
        >
          <Map size={14} />
          <span>{show2DMap ? '3D CITY' : '2D MAP'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleAudio}
          className={`hud-pill-btn ${isAudioOn ? 'active' : ''}`}
          aria-label={isAudioOn ? 'Mute ambient sound' : 'Play ambient sound'}
          title="Toggle Ambient Sound"
        >
          {isAudioOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          <span>{isAudioOn ? 'AUDIO ON' : 'AUDIO'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="hud-pill-btn"
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          title="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>

        <button
          type="button"
          onClick={onResetCamera}
          className="hud-pill-btn"
          aria-label="Reset camera to coastal overview"
          title="Reset Camera"
        >
          <RotateCcw size={14} />
          <span>RESET</span>
        </button>
      </div>
    </>
  );
}
