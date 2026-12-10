import { useCharacterStore } from '../store/characterStore';
import type { DotRating } from '../types/character';
import { DotRating as DotRatingWidget } from './DotRating';
import './EdgePerks.css';

export function EdgePerks() {
  const { character, addEdgePerk, updateEdgePerk, removeEdgePerk } = useCharacterStore();

  return (
    <section className="sheet-section">
      <h2 className="section-title">
        Edges &amp; Perks
        <button
          type="button"
          className="add-btn"
          onClick={() =>
            addEdgePerk({ id: crypto.randomUUID(), name: '', edge: '', description: '' })
          }
        >
          + Add
        </button>
      </h2>
      {character.edgePerks.length === 0 && (
        <p className="empty-hint">No edges or perks added yet.</p>
      )}
      <div className="edge-list">
        {character.edgePerks.map((perk) => (
          <div key={perk.id} className="edge-card">
            <div className="edge-row">
              <input
                type="text"
                className="edge-name"
                placeholder="Edge / Perk name"
                value={perk.name}
                onChange={(e) => updateEdgePerk(perk.id, { name: e.target.value })}
              />
              <input
                type="text"
                className="edge-source"
                placeholder="Edge (source)"
                value={perk.edge}
                onChange={(e) => updateEdgePerk(perk.id, { edge: e.target.value })}
              />
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeEdgePerk(perk.id)}
                aria-label="Remove"
              >
                ✕
              </button>
            </div>
            <textarea
              className="edge-desc"
              placeholder="Description / notes…"
              rows={2}
              value={perk.description}
              onChange={(e) => updateEdgePerk(perk.id, { description: e.target.value })}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
