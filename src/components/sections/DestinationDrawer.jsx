import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { CITY_DESTINATIONS } from '../../data/portfolioData';
import AboutPanel from '../sections/AboutPanel';
import SkillsPanel from '../sections/SkillsPanel';
import ProjectsPanel from '../sections/ProjectsPanel';
import ExperiencePanel from '../sections/ExperiencePanel';
import ContactPanel from '../sections/ContactPanel';

export default function DestinationDrawer({ activeDestination, onClose, onSelectDestination }) {
  const isOpen = activeDestination && activeDestination !== 'overview';
  const destinations = CITY_DESTINATIONS.filter((d) => d.id !== 'overview');
  const currentIdx = destinations.findIndex((d) => d.id === activeDestination);
  const currentDest = destinations[currentIdx];

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleStep = (delta) => {
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + delta + destinations.length) % destinations.length;
    onSelectDestination(destinations[nextIdx].id);
  };

  return (
    <AnimatePresence>
      {isOpen && currentDest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'rgba(4, 6, 14, 0.56)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4.5rem 1rem 4.8rem',
          }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={currentDest.buildingName}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="hud-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(1040px, 100%)',
              maxHeight: '100%',
              borderRadius: '22px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderColor: `${currentDest.color}55`,
            }}
          >
            {/* Header bar */}
            <div
              style={{
                padding: '0.9rem 1.25rem',
                borderBottom: '1px solid rgba(245, 245, 250, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-hud)',
                    fontSize: '0.7rem',
                    padding: '0.25rem 0.55rem',
                    borderRadius: '999px',
                    background: `${currentDest.color}22`,
                    border: `1px solid ${currentDest.color}66`,
                    color: currentDest.color,
                  }}
                >
                  {currentDest.code}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-hud)',
                    fontSize: '0.84rem',
                    letterSpacing: '0.12em',
                  }}
                >
                  {currentDest.buildingName.toUpperCase()}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="hud-pill-btn"
                  aria-label="Previous destination"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="hud-pill-btn"
                  aria-label="Next destination"
                >
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="hud-pill-btn"
                  aria-label="Return to 3D city view"
                >
                  <X size={15} />
                  <span>EXPLORE CITY</span>
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div style={{ padding: 'clamp(1.1rem, 2.5vw, 1.85rem)', overflowY: 'auto' }}>
              {activeDestination === 'about' && <AboutPanel />}
              {activeDestination === 'skills' && <SkillsPanel />}
              {activeDestination === 'projects' && <ProjectsPanel />}
              {activeDestination === 'experience' && <ExperiencePanel />}
              {activeDestination === 'contact' && <ContactPanel />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
