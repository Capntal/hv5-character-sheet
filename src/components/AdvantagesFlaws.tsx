import { useCharacterStore } from '../store/characterStore';
import { DotRating } from './DotRating';
import type { DotRating as DotRatingType } from '../types/character';
import './AdvantagesFlaws.css';

export function AdvantagesFlaws() {
  const { character, addAdvantage, updateAdvantage, removeAdvantage, addFlaw, updateFlaw, removeFlaw } =
    useCharacterStore();

  return (
    <div className="adv-flaw-grid">
      {/* Advantages */}
      <section className="sheet-section">
        <h2 className="section-title">
          Advantages
          <button type="button" className="add-btn" onClick={addAdvantage}>
            + Add
          </button>
        </h2>
        {character.advantages.length === 0 && <p className="empty-hint">No advantages added.</p>}
        {character.advantages.map((adv) => (
          <div key={adv.id} className="adv-row">
            <input
              type="text"
              className="adv-name"
              placeholder="Name"
              value={adv.name}
              onChange={(e) => updateAdvantage(adv.id, { name: e.target.value })}
            />
            <DotRating
              value={adv.rating}
              onChange={(v) => updateAdvantage(adv.id, { rating: v as DotRatingType })}
            />
            <input
              type="text"
              className="adv-notes"
              placeholder="Notes"
              value={adv.notes}
              onChange={(e) => updateAdvantage(adv.id, { notes: e.target.value })}
            />
            <button type="button" className="remove-btn" onClick={() => removeAdvantage(adv.id)}>
              ✕
            </button>
          </div>
        ))}
      </section>

      {/* Flaws */}
      <section className="sheet-section">
        <h2 className="section-title">
          Flaws
          <button type="button" className="add-btn" onClick={addFlaw}>
            + Add
          </button>
        </h2>
        {character.flaws.length === 0 && <p className="empty-hint">No flaws added.</p>}
        {character.flaws.map((flaw) => (
          <div key={flaw.id} className="adv-row">
            <input
              type="text"
              className="adv-name"
              placeholder="Name"
              value={flaw.name}
              onChange={(e) => updateFlaw(flaw.id, { name: e.target.value })}
            />
            <input
              type="text"
              className="adv-notes"
              placeholder="Notes"
              value={flaw.notes}
              onChange={(e) => updateFlaw(flaw.id, { notes: e.target.value })}
            />
            <button type="button" className="remove-btn" onClick={() => removeFlaw(flaw.id)}>
              ✕
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
