import { NOTES } from '../utils/notes';
import type { Note } from '../utils/notes';
import { TUNING_FAMILIES, buildTuning } from '../utils/tunings';
import './TuningPalette.css';

interface TuningPaletteProps {
  tuning: Note[];
  presetId: string;
  presetRoot: Note | null;
  onTuningChange: (stringIndex: number, note: Note) => void;
  onApplyTuning: (notes: Note[], presetId: string, presetRoot: Note) => void;
  onClick?: (e: React.MouseEvent) => void;
}

export function TuningPalette({ tuning, presetId, presetRoot, onTuningChange, onApplyTuning, onClick }: TuningPaletteProps) {
  // Strings are 1-indexed for display (1 is high E, 6 is low E)
  // Our internal index 0 is low E (6th string), 5 is high E (1st string)
  const stringsDisplay = [
    { label: '6', index: 0 },
    { label: '5', index: 1 },
    { label: '4', index: 2 },
    { label: '3', index: 3 },
    { label: '2', index: 4 },
    { label: '1', index: 5 },
  ];

  const handleFamilyChange = (nextFamilyId: string) => {
    const family = TUNING_FAMILIES.find(f => f.id === nextFamilyId);
    if (!family) return;
    const root = presetRoot ?? family.defaultRoot;
    onApplyTuning(buildTuning(family, root), family.id, root);
  };

  const handleRootChange = (nextRoot: Note) => {
    const family = TUNING_FAMILIES.find(f => f.id === presetId);
    if (!family) return;
    onApplyTuning(buildTuning(family, nextRoot), family.id, nextRoot);
  };

  const isCustom = presetId === 'custom';

  return (
    <div className="tuning-palette" onClick={onClick}>
      <span className="tuning-label">Tuning</span>

      <div className="tuning-presets">
        <div className="tuning-string">
          <label htmlFor="tuning-family" className="tuning-string-label">Preset</label>
          <select
            id="tuning-family"
            className="tuning-select tuning-select-preset"
            value={presetId}
            onChange={(e) => handleFamilyChange(e.target.value)}
          >
            <option value="custom" disabled>Custom</option>
            {TUNING_FAMILIES.map(family => (
              <option key={family.id} value={family.id}>{family.label}</option>
            ))}
          </select>
        </div>

        <div className="tuning-string">
          <label htmlFor="tuning-root" className="tuning-string-label">Key</label>
          <select
            id="tuning-root"
            className="tuning-select tuning-select-preset"
            value={presetRoot ?? ''}
            disabled={isCustom}
            onChange={(e) => handleRootChange(e.target.value as Note)}
          >
            {isCustom && <option value="">—</option>}
            {NOTES.map(note => (
              <option key={note} value={note}>{note}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="tuning-controls">
        {stringsDisplay.map(({ label, index }) => (
          <div key={index} className="tuning-string">
            <label htmlFor={`string-${index}`} className="tuning-string-label">{label}</label>
            <select
              id={`string-${index}`}
              className="tuning-select"
              value={tuning[index]}
              onChange={(e) => onTuningChange(index, e.target.value as Note)}
            >
              {NOTES.map(note => (
                <option key={note} value={note}>{note}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
