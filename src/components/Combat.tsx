import { useCharacterStore } from '../store/characterStore';
import './Combat.css';

export function Combat() {
  const { character, addWeapon, updateWeapon, removeWeapon } = useCharacterStore();

  return (
    <section className="sheet-section">
      <h2 className="section-title">
        Weapons &amp; Combat
        <button type="button" className="add-btn" onClick={addWeapon}>
          + Add Weapon
        </button>
      </h2>
      {character.weapons.length === 0 && <p className="empty-hint">No weapons added.</p>}
      {character.weapons.length > 0 && (
        <div className="weapon-table">
          <div className="weapon-header">
            <span>Name</span>
            <span>Dice Pool</span>
            <span>Damage</span>
            <span>Range</span>
            <span>Clip</span>
            <span>Notes</span>
            <span />
          </div>
          {character.weapons.map((w) => (
            <div key={w.id} className="weapon-row">
              <input value={w.name} onChange={(e) => updateWeapon(w.id, { name: e.target.value })} placeholder="Name" />
              <input value={w.pool} onChange={(e) => updateWeapon(w.id, { pool: e.target.value })} placeholder="Pool" />
              <input value={w.damage} onChange={(e) => updateWeapon(w.id, { damage: e.target.value })} placeholder="Dmg" />
              <input value={w.range} onChange={(e) => updateWeapon(w.id, { range: e.target.value })} placeholder="Range" />
              <input value={w.clip} onChange={(e) => updateWeapon(w.id, { clip: e.target.value })} placeholder="Clip" />
              <input value={w.notes} onChange={(e) => updateWeapon(w.id, { notes: e.target.value })} placeholder="Notes" />
              <button type="button" className="remove-btn" onClick={() => removeWeapon(w.id)}>✕</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
