import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function SkillPanel({ skill, accent, isSelected, onSelect }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(skill)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{
        textAlign: 'left',
        padding: '0.95rem 1rem',
        borderRadius: '14px',
        border: `1px solid ${isSelected ? accent : 'rgba(245, 245, 250, 0.14)'}`,
        background: isSelected
          ? `linear-gradient(135deg, ${accent}22, rgba(8, 11, 24, 0.88))`
          : 'rgba(255, 255, 255, 0.035)',
        color: 'var(--soft-white)',
        cursor: 'pointer',
        transformStyle: 'preserve-3d',
        boxShadow: isSelected ? `0 0 22px ${accent}33` : 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.35rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>{skill.name}</span>
        <ChevronRight size={15} color={accent} />
      </div>
      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
        {skill.role}
      </span>
    </motion.button>
  );
}
