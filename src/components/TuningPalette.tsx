import { useState } from 'react';
import { NOTES } from '../utils/notes';
import type { Note } from '../utils/notes';
import { TUNING_FAMILIES, buildTuning } from '../utils/tunings';
import './TuningPalette.css';

interface TuningPaletteProps {
  tuning: Note[];
  onTuningChange: (stringIndex: number, note: Note) => void;
  onApplyTuning: (notes: Note[]) => void;
  onReset: () => void;
  onClick?: (e: React.MouseEvent) => void;
}

export function TuningPalette({ tuning, onTuningChange, onApplyTuning, onReset, onClick }: TuningPaletteProps) {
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

  const [familyId, setFamilyId] = useState(TUNING_FAMILIES[0].id);
  const [rootNote, setRootNote] = useState<Note>(TUNING_FAMILIES[0].defaultRoot);

  const applyPreset = (nextFamilyId: string, nextRoot: Note) => {
    const family = TUNING_FAMILIES.find(f => f.id === nextFamilyId) ?? TUNING_FAMILIES[0];
    onApplyTuning(buildTuning(family, nextRoot));
  };

  const handleFamilyChange = (nextFamilyId: string) => {
    const family = TUNING_FAMILIES.find(f => f.id === nextFamilyId) ?? TUNING_FAMILIES[0];
    setFamilyId(nextFamilyId);
    setRootNote(family.defaultRoot);
    applyPreset(nextFamilyId, family.defaultRoot);
  };

  const handleRootChange = (nextRoot: Note) => {
    setRootNote(nextRoot);
    applyPreset(familyId, nextRoot);
  };

  return (
    <div className="tuning-palette" onClick={onClick}>
      <span className="palette-label">Tuning</span>

      <div className="tuning-presets">
        <div className="tuning-string">
          <label htmlFor="tuning-family" className="tuning-string-label">Preset</label>
          <select
            id="tuning-family"
            className="tuning-select tuning-select-preset"
            value={familyId}
            onChange={(e) => handleFamilyChange(e.target.value)}
          >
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
            value={rootNote}
            onChange={(e) => handleRootChange(e.target.value as Note)}
          >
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
      <button className="reset-tuning" title="Reset Tuning" aria-label="Reset Tuning" onClick={(e) => {
        e.stopPropagation();
        setFamilyId(TUNING_FAMILIES[0].id);
        setRootNote(TUNING_FAMILIES[0].defaultRoot);
        onReset();
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>
    </div>
  );
}
