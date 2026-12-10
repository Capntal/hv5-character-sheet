import { useCharacterStore } from '../store/characterStore';
import type { CharacterInfo } from '../types/character';
import './CharacterHeader.css';

const FIELDS: { key: keyof CharacterInfo; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'concept', label: 'Concept' },
  { key: 'chronicle', label: 'Chronicle' },
  { key: 'cell', label: 'Cell' },
  { key: 'drive', label: 'Drive' },
  { key: 'hunter', label: 'Hunter (Tier)' },
  { key: 'creed', label: 'Creed' },
  { key: 'ambition', label: 'Ambition' },
  { key: 'desire', label: 'Desire' },
];

function safeFileName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return 'unnamed-hunter';
  return trimmed.toLowerCase().replace(/[^a-z0-9-_]+/g, '-').replace(/-+/g, '-');
}

function downloadJson(data: unknown, fileName: string): void {
  const payload = JSON.stringify(data, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function CharacterHeader() {
  const {
    character,
    characters,
    activeCharacterId,
    setInfo,
    switchCharacter,
    createCharacter,
    duplicateCharacter,
    deleteCharacter,
  } = useCharacterStore();

  const characterEntries = Object.entries(characters);

  return (
    <section className="character-header">
      <div className="header-top-row">
        <h1 className="sheet-title">Hunter: the Reckoning</h1>
        <div className="save-tools">
          <label className="save-label" htmlFor="character-select">
            Saved Characters
          </label>
          <select
            id="character-select"
            className="save-select"
            value={activeCharacterId}
            onChange={(e) => switchCharacter(e.target.value)}
          >
            {characterEntries.map(([id, value], index) => {
              const label = value.info.name.trim() || `Unnamed Hunter ${index + 1}`;
              return (
                <option key={id} value={id}>
                  {label}
                </option>
              );
            })}
          </select>

          <button type="button" className="save-btn" onClick={createCharacter}>
            New
          </button>
          <button type="button" className="save-btn" onClick={() => duplicateCharacter(activeCharacterId)}>
            Duplicate
          </button>
          <button
            type="button"
            className="save-btn save-btn--warn"
            onClick={() => {
              const name = character.info.name.trim() || 'this character';
              if (window.confirm(`Delete ${name}?`)) {
                deleteCharacter(activeCharacterId);
              }
            }}
          >
            Delete
          </button>
          <button
            type="button"
            className="save-btn"
            onClick={() => {
              const baseName = safeFileName(character.info.name);
              downloadJson(character, `${baseName}.json`);
            }}
          >
            Export Active
          </button>
          <button
            type="button"
            className="save-btn"
            onClick={() => {
              const exportBundle = {
                exportedAt: new Date().toISOString(),
                activeCharacterId,
                characters,
              };
              downloadJson(exportBundle, 'hunter-character-saves.json');
            }}
          >
            Export All
          </button>
        </div>
      </div>
      <div className="header-grid">
        {FIELDS.map(({ key, label }) => (
          <label key={key} className="header-field">
            <span className="field-label">{label}</span>
            <input
              type="text"
              value={character.info[key]}
              onChange={(e) => setInfo(key, e.target.value)}
              className="field-input"
            />
          </label>
        ))}
      </div>
    </section>
  );
}
