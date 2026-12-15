import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import SkillPanel from './SkillPanel';

export default function SkillsPanel() {
  const [activeCategoryId, setActiveCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeCategoryId) || SKILL_CATEGORIES[0];
  const [selectedSkill, setSelectedSkill] = useState(activeCategory.skills[0]);

  const handleCategoryChange = (category) => {
    setActiveCategoryId(category.id);
    setSelectedSkill(category.skills[0]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'grid', gap: '1.35rem' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              color: 'var(--neon-purple)',
            }}
          >
            <Cpu size={15} />
            <span>LOCATION 02 // SKILLS UNIVERSE</span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              margin: '0.25rem 0 0',
              letterSpacing: '0.06em',
            }}
          >
            VERIFIED TECHNICAL STACK
          </h2>
        </div>
      </div>

      {/* Category tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {SKILL_CATEGORIES.map((category) => {
          const active = category.id === activeCategory.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`hud-pill-btn ${active ? 'active' : ''}`}
              style={{ borderColor: active ? category.accent : undefined }}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
        {activeCategory.summary}
      </p>

      {/* Skill floating glass grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))',
          gap: '0.8rem',
          perspective: '900px',
        }}
      >
        {activeCategory.skills.map((skill) => (
          <SkillPanel
            key={skill.name}
            skill={skill}
            accent={activeCategory.accent}
            isSelected={selectedSkill?.name === skill.name}
            onSelect={setSelectedSkill}
          />
        ))}
      </div>

      {/* Detailed selected skill inspector */}
      {selectedSkill && (
        <div
          style={{
            padding: '1.1rem 1.25rem',
            borderRadius: '14px',
            background: `linear-gradient(135deg, ${activeCategory.accent}18, rgba(8, 11, 24, 0.9))`,
            border: `1px solid ${activeCategory.accent}55`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              color: activeCategory.accent,
            }}
          >
            <Layers size={14} />
            <span>{selectedSkill.name.toUpperCase()} — VERIFIED APPLICATION</span>
          </div>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--soft-white)', lineHeight: 1.6, fontSize: '0.94rem' }}>
            {selectedSkill.usage}
          </p>
        </div>
      )}
    </motion.div>
  );
}
