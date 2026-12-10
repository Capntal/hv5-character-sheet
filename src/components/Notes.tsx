import { useCharacterStore } from '../store/characterStore';
import './Notes.css';

export function Notes() {
  const { character, setNotes, resetCharacter } = useCharacterStore();

  return (
    <section className="sheet-section notes-section">
      <h2 className="section-title">Notes</h2>
      <textarea
        className="notes-textarea"
        rows={8}
        placeholder="Session notes, backstory, contacts, etc…"
        value={character.notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <div className="notes-footer">
        <button
          type="button"
          className="danger-btn"
          onClick={() => {
            if (window.confirm('Reset the entire character sheet? This cannot be undone.')) {
              resetCharacter();
            }
          }}
        >
          Reset Character
        </button>
      </div>
    </section>
  );
}
