import { useState } from 'react';
import { NOTES } from '../utils/notes';
import type { Note } from '../utils/notes';
import { CHORD_QUALITIES, getChordNotes, getChordDegrees } from '../utils/chords';
import './ChordPalette.css';

interface ChordPaletteProps {
  // The chord currently highlighted on the fretboard, or null if none/cleared.
  // Drives the Key and Quality selects so they never show a selection that
  // isn't actually active (which would stop the browser from re-firing
  // onChange when the same option is picked again).
  activeChordRoot: Note | null;
  activeChordId: string | null;
  onChange: (root: Note, chordId: string | null) => void;
  onClick?: (e: React.MouseEvent) => void;
}

const NONE = 'none';

export function ChordPalette({ activeChordRoot, activeChordId, onChange, onClick }: ChordPaletteProps) {
  const [fallbackRoot, setFallbackRoot] = useState<Note>('C');
  const root = activeChordRoot ?? fallbackRoot;
  const chordId = activeChordId ?? NONE;

  const handleRootChange = (nextRoot: Note) => {
    setFallbackRoot(nextRoot);
    if (chordId !== NONE) {
      onChange(nextRoot, chordId);
    }
  };

  const handleChordChange = (nextChordId: string) => {
    onChange(root, nextChordId === NONE ? null : nextChordId);
  };

  return (
    <div className="chord-palette" onClick={onClick}>
      <span className="palette-label">Chord</span>
      <div className="chord-controls">
        <div className="chord-field">
          <label htmlFor="chord-root" className="chord-field-label">Key</label>
          <select
            id="chord-root"
            className="chord-select"
            value={root}
            onChange={(e) => handleRootChange(e.target.value as Note)}
          >
            {NOTES.map(note => (
              <option key={note} value={note}>{note}</option>
            ))}
          </select>
        </div>

        <div className="chord-field">
          <label htmlFor="chord-quality" className="chord-field-label">Quality</label>
          <select
            id="chord-quality"
            className="chord-select chord-select-quality"
            value={chordId}
            onChange={(e) => handleChordChange(e.target.value)}
          >
            <option value={NONE}>None</option>
            {CHORD_QUALITIES.map(chord => (
              <option key={chord.id} value={chord.id}>{chord.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="chord-info">
        {chordId !== NONE ? (
          <>
            <div className="chord-info-notes">
              {getChordNotes(root, chordId).map((note, i) => (
                <span key={i} className="chord-info-note">{note}</span>
              ))}
            </div>
            <div className="chord-info-degrees">{getChordDegrees(chordId).join(' – ')}</div>
          </>
        ) : (
          <div className="chord-info-placeholder">Pick a key and quality to see its notes</div>
        )}
      </div>
    </div>
  );
}
