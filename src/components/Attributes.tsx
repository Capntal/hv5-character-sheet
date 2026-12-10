import { useCharacterStore } from '../store/characterStore';
import { ATTRIBUTE_CATEGORIES, ATTRIBUTE_LABELS } from '../types/character';
import type { DotRating } from '../types/character';
import { DotRating as DotRatingWidget } from './DotRating';
import './Attributes.css';

export function Attributes() {
  const { character, setAttribute } = useCharacterStore();

  return (
    <section className="sheet-section">
      <h2 className="section-title">Attributes</h2>
      <div className="attributes-grid">
        {ATTRIBUTE_CATEGORIES.map(({ label, attrs }) => (
          <div key={label} className="attr-category">
            <h3 className="category-label">{label}</h3>
            {attrs.map((attr) => (
              <div key={attr} className="attr-row">
                <span className="attr-name">{ATTRIBUTE_LABELS[attr]}</span>
                <DotRatingWidget
                  value={character.attributes[attr]}
                  onChange={(v) => setAttribute(attr, v as DotRating)}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
