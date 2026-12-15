import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: index * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.18s ease, border-color 0.2s ease',
        borderRadius: '18px',
        background: 'linear-gradient(155deg, rgba(16, 24, 52, 0.85), rgba(8, 11, 24, 0.94))',
        border: '1px solid rgba(0, 217, 255, 0.22)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Visual header: real screenshot if available in GitHub, else clean architectural preview */}
      {project.screenshot ? (
        <div style={{ position: 'relative', height: '165px', overflow: 'hidden', background: '#050814' }}>
          <img
            src={project.screenshot}
            alt={`${project.name} screenshot`}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 55%, rgba(8,11,24,0.92) 100%)',
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: '0.65rem',
              right: '0.75rem',
              padding: '0.25rem 0.6rem',
              borderRadius: '999px',
              background: 'rgba(8, 11, 24, 0.8)',
              border: '1px solid rgba(0, 217, 255, 0.45)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.62rem',
              color: 'var(--electric-cyan)',
            }}
          >
            {project.year}
          </span>
        </div>
      ) : (
        <div
          style={{
            padding: '0.95rem 1.15rem',
            background:
              'linear-gradient(135deg, rgba(0, 217, 255, 0.12), rgba(155, 77, 255, 0.14))',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.64rem',
              letterSpacing: '0.14em',
              color: 'var(--electric-cyan)',
            }}
          >
            <Layers size={13} />
            {project.category.toUpperCase()}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.64rem',
              color: 'var(--sunset-orange)',
            }}
          >
            {project.year}
          </span>
        </div>
      )}

      <div style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.75rem' }}>
        <div>
          {project.screenshot && (
            <div
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.62rem',
                letterSpacing: '0.14em',
                color: 'var(--electric-cyan)',
                marginBottom: '0.25rem',
              }}
            >
              {project.category.toUpperCase()}
            </div>
          )}
          <h3 style={{ margin: 0, fontSize: '1.08rem', lineHeight: 1.3 }}>{project.name}</h3>
        </div>

        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.87rem', lineHeight: 1.55 }}>
          {project.description}
        </p>

        <ul
          style={{
            margin: 0,
            paddingLeft: '1.05rem',
            color: 'rgba(245, 245, 250, 0.82)',
            fontSize: '0.8rem',
            lineHeight: 1.5,
          }}
        >
          {project.features.slice(0, 3).map((feat) => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: 'auto' }}>
          {project.technologies.map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: '0.7rem',
                padding: '0.22rem 0.55rem',
                borderRadius: '999px',
                background: 'rgba(155, 77, 255, 0.15)',
                border: '1px solid rgba(155, 77, 255, 0.35)',
                color: '#e5d4ff',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons — only render real verified links */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', paddingTop: '0.35rem' }}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hud-pill-btn"
              style={{ textDecoration: 'none', color: 'var(--soft-white)' }}
            >
              <Github size={14} />
              <span>GITHUB REPO</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hud-pill-btn active"
              style={{ textDecoration: 'none' }}
            >
              <ExternalLink size={14} />
              <span>LIVE DEMO</span>
            </a>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Documented on Resume (2024)
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
