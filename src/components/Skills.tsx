import { useState } from 'react';
import { useCharacterStore } from '../store/characterStore';
import { SKILL_CATEGORIES, SKILL_LABELS } from '../types/character';
import type { DotRating } from '../types/character';
import { DotRating as DotRatingWidget } from './DotRating';
import './Skills.css';

export function Skills() {
  const { character, setSkillValue, setSkillSpeciality } = useCharacterStore();
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  return (
    <section className="sheet-section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {SKILL_CATEGORIES.map(({ label, skills }) => (
          <div key={label} className="skill-category">
            <h3 className="category-label">{label}</h3>
            {skills.map((skill) => {
              const data = character.skills[skill];
              const isExpanded = expandedSkill === skill;
              return (
                <div key={skill} className="skill-block">
                  <div className="skill-row">
                    <button
                      type="button"
                      className="skill-name-btn"
                      onClick={() => setExpandedSkill(isExpanded ? null : skill)}
                      aria-expanded={isExpanded}
                    >
                      {SKILL_LABELS[skill]}
                      {data.speciality && (
                        <span className="speciality-badge"> ({data.speciality})</span>
                      )}
                    </button>
                    <DotRatingWidget
                      value={data.value}
                      onChange={(v) => setSkillValue(skill, v as DotRating)}
                    />
                  </div>
                  {isExpanded && (
                    <input
                      type="text"
                      className="speciality-input"
                      placeholder="Speciality…"
                      value={data.speciality}
                      onChange={(e) => setSkillSpeciality(skill, e.target.value)}
                    />
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
