import { useCharacterStore } from '../store/characterStore';
import './Trackers.css';

/** Renders a row of clickable boxes for a damage/willpower tracker.
 *  Boxes fill from the right: aggravated (red) first, then superficial (yellow).
 */
function DamageTrack({
  label,
  max,
  superficial,
  aggravated,
  onSup,
  onAgg,
}: {
  label: string;
  max: number;
  superficial: number;
  aggravated: number;
  onSup: (v: number) => void;
  onAgg: (v: number) => void;
}) {
  const boxes = Array.from({ length: max }, (_, i) => {
    const pos = max - 1 - i; // position from right
    if (pos < aggravated) return 'agg';
    if (pos < aggravated + superficial) return 'sup';
    return 'empty';
  });

  return (
    <div className="track">
      <span className="track-label">{label}</span>
      <div className="track-boxes">
        {boxes.map((state, i) => (
          <button
            key={i}
            type="button"
            className={`track-box track-box--${state}`}
            onClick={() => {
              // clicking cycles: empty → sup → agg → empty
              const pos = max - 1 - i;
              if (state === 'empty') {
                // fill superficial up to this box
                onSup(max - i - (aggravated > max - i - 1 ? aggravated : 0));
              } else if (state === 'sup') {
                onAgg(pos + 1);
                onSup(Math.max(0, superficial - 1));
              } else {
                onAgg(pos);
              }
            }}
          />
        ))}
      </div>
      <div className="track-legend">
        <span className="legend-sup">/{superficial} sup</span>
        <span className="legend-agg">✕{aggravated} agg</span>
      </div>
    </div>
  );
}

function SimpleTrack({
  label,
  max,
  current,
  onChange,
  colorClass,
}: {
  label: string;
  max: number;
  current: number;
  onChange: (v: number) => void;
  colorClass: string;
}) {
  return (
    <div className="track">
      <span className="track-label">{label}</span>
      <div className="track-boxes">
        {Array.from({ length: max }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={`track-box ${i < current ? colorClass : 'track-box--empty'}`}
            onClick={() => onChange(i + 1 === current ? 0 : i + 1)}
          />
        ))}
      </div>
    </div>
  );
}

export function Trackers() {
  const { character, setHealth, setWillpower, setDespair, setConviction, setExperience, setTotalExperience } =
    useCharacterStore();

  // Max health = Stamina + 3; max willpower = Composure + Resolve
  const maxHealth = character.attributes.stamina + 3;
  const maxWillpower = character.attributes.composure + character.attributes.resolve;

  return (
    <section className="sheet-section">
      <h2 className="section-title">Trackers</h2>
      <div className="trackers-grid">
        <DamageTrack
          label="Health"
          max={maxHealth}
          superficial={character.health.superficial}
          aggravated={character.health.aggravated}
          onSup={(v) => setHealth('superficial', Math.max(0, Math.min(v, maxHealth - character.health.aggravated)))}
          onAgg={(v) => setHealth('aggravated', Math.max(0, Math.min(v, maxHealth)))}
        />
        <DamageTrack
          label="Willpower"
          max={maxWillpower}
          superficial={character.willpower.superficial}
          aggravated={character.willpower.aggravated}
          onSup={(v) => setWillpower('superficial', Math.max(0, Math.min(v, maxWillpower - character.willpower.aggravated)))}
          onAgg={(v) => setWillpower('aggravated', Math.max(0, Math.min(v, maxWillpower)))}
        />
        <SimpleTrack
          label="Despair"
          max={10}
          current={character.despair.current}
          onChange={setDespair}
          colorClass="track-box--despair"
        />
        <SimpleTrack
          label="Conviction"
          max={5}
          current={character.conviction}
          onChange={setConviction}
          colorClass="track-box--conviction"
        />
        <div className="xp-block">
          <div className="xp-field">
            <label className="field-label">Experience</label>
            <input
              type="number"
              min={0}
              className="xp-input"
              value={character.experience}
              onChange={(e) => setExperience(Math.max(0, parseInt(e.target.value) || 0))}
            />
          </div>
          <div className="xp-field">
            <label className="field-label">Total XP</label>
            <input
              type="number"
              min={0}
              className="xp-input"
              value={character.totalExperience}
              onChange={(e) => setTotalExperience(Math.max(0, parseInt(e.target.value) || 0))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
