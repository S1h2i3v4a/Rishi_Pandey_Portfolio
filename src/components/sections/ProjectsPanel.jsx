import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ProjectsPanel() {
  const [filter, setFilter] = useState('ALL');

  const filtered = useMemo(() => {
    if (filter === 'ALL') return PROJECTS;
    if (filter === 'AI/ML') {
      return PROJECTS.filter((p) => /AI|ML|Deep Learning|NLP|FinTech|Analytics|Conversational/i.test(p.category));
    }
    if (filter === 'WEB') {
      return PROJECTS.filter((p) => /Flask|Full Stack|Database/i.test(p.category));
    }
    return PROJECTS;
  }, [filter]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'grid', gap: '1.25rem' }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '0.85rem',
        }}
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
              color: 'var(--electric-cyan)',
            }}
          >
            <Building2 size={15} />
            <span>LOCATION 03 // PROJECTS HEADQUARTERS</span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              margin: '0.25rem 0 0',
              letterSpacing: '0.06em',
            }}
          >
            DEPLOYED & VERIFIED SYSTEMS
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          {['ALL', 'AI/ML', 'WEB'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`hud-pill-btn ${filter === tab ? 'active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1rem',
        }}
      >
        {filtered.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </motion.div>
  );
}
