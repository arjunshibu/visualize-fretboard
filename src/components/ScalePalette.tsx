import { useState } from 'react';
import { NOTES } from '../utils/notes';
import type { Note } from '../utils/notes';
import { SCALES, SCALE_CATEGORIES, getScaleNotes, getScaleSteps } from '../utils/scales';
import { CAGED_SCALE_IDS, CAGED_BOX_NUMBERS } from '../utils/caged';
import './ScalePalette.css';

interface ScalePaletteProps {
  // The scale currently highlighted on the fretboard, or null if none/cleared.
  // Drives the Mode select so it never shows a selection that isn't actually
  // active (which would stop the browser from re-firing onChange when the
  // same option is picked again).
  activeScaleId: string | null;
  onChange: (root: Note, scaleId: string | null) => void;
  // CAGED/box position (pentatonic scales only). Null means "All" (no
  // position restriction).
  cagedBox: number | null;
  onCagedBoxChange: (box: number | null) => void;
  onClick?: (e: React.MouseEvent) => void;
}

const NONE = 'none';
const ALL = 'all';

export function ScalePalette({ activeScaleId, onChange, cagedBox, onCagedBoxChange, onClick }: ScalePaletteProps) {
  const [root, setRoot] = useState<Note>('C');
  const scaleId = activeScaleId ?? NONE;
  const showCagedSelector = CAGED_SCALE_IDS.includes(scaleId);

  const handleRootChange = (nextRoot: Note) => {
    setRoot(nextRoot);
    if (scaleId !== NONE) {
      onChange(nextRoot, scaleId);
    }
  };

  const handleScaleChange = (nextScaleId: string) => {
    onChange(root, nextScaleId === NONE ? null : nextScaleId);
  };

  return (
    <div className="scale-palette" onClick={onClick}>
      <span className="palette-label">Scale</span>
      <div className="scale-controls">
        <div className="scale-field">
          <label htmlFor="scale-root" className="scale-field-label">Key</label>
          <select
            id="scale-root"
            className="scale-select"
            value={root}
            onChange={(e) => handleRootChange(e.target.value as Note)}
          >
            {NOTES.map(note => (
              <option key={note} value={note}>{note}</option>
            ))}
          </select>
        </div>

        <div className="scale-field">
          <label htmlFor="scale-mode" className="scale-field-label">Mode</label>
          <select
            id="scale-mode"
            className="scale-select scale-select-mode"
            value={scaleId}
            onChange={(e) => handleScaleChange(e.target.value)}
          >
            <option value={NONE}>None</option>
            {SCALE_CATEGORIES.map(category => (
              <optgroup key={category} label={category}>
                {SCALES.filter(scale => scale.category === category).map(scale => (
                  <option key={scale.id} value={scale.id}>{scale.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="scale-info">
        <div className="scale-info-main">
          {scaleId !== NONE ? (
            <>
              <div className="scale-info-notes">
                {getScaleNotes(root, scaleId).map((note, i) => (
                  <span key={i} className="scale-info-note">{note}</span>
                ))}
              </div>
              <div className="scale-info-steps">{getScaleSteps(scaleId).join(' – ')}</div>
            </>
          ) : (
            <div className="scale-info-placeholder">Pick a key and mode to see its notes and steps</div>
          )}
        </div>

        {showCagedSelector && (
          <>
            <div className="scale-info-divider" />
            <select
              id="scale-position"
              aria-label="Position"
              className="scale-select scale-select-position"
              value={cagedBox ?? ALL}
              onChange={(e) => onCagedBoxChange(e.target.value === ALL ? null : Number(e.target.value))}
            >
              <option value={ALL}>All</option>
              {CAGED_BOX_NUMBERS.map(box => (
                <option key={box} value={box}>{box}</option>
              ))}
            </select>
          </>
        )}
      </div>
    </div>
  );
}
