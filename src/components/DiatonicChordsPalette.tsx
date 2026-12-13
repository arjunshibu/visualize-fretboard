import type { Note } from '../utils/notes';
import { getDiatonicChords, formatChordSymbol } from '../utils/chords';
import './DiatonicChordsPalette.css';

interface DiatonicChordsPaletteProps {
  root: Note;
  scaleId: string;
  activeChordRoot: Note | null;
  activeChordId: string | null;
  onChordSelect: (root: Note, chordId: string) => void;
  onClick?: (e: React.MouseEvent) => void;
}

export function DiatonicChordsPalette({ root, scaleId, activeChordRoot, activeChordId, onChordSelect, onClick }: DiatonicChordsPaletteProps) {
  const diatonicChords = getDiatonicChords(root, scaleId);

  return (
    <div className="diatonic-chords" onClick={onClick}>
      <span className="palette-label">Chords in this scale</span>
      {diatonicChords.length > 0 ? (
        <>
          <div className="diatonic-chords-row">
            {diatonicChords.map(chord => chord.triadId && (
              <button
                key={`triad-${chord.degree}`}
                className={`diatonic-chord-chip ${activeChordRoot === chord.root && activeChordId === chord.triadId ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onChordSelect(chord.root, chord.triadId!);
                }}
              >
                {formatChordSymbol(chord.root, chord.triadId)}
              </button>
            ))}
          </div>
          <div className="diatonic-chords-row">
            {diatonicChords.map(chord => chord.seventhId && (
              <button
                key={`seventh-${chord.degree}`}
                className={`diatonic-chord-chip ${activeChordRoot === chord.root && activeChordId === chord.seventhId ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onChordSelect(chord.root, chord.seventhId!);
                }}
              >
                {formatChordSymbol(chord.root, chord.seventhId)}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="diatonic-chords-placeholder">This scale has no diatonic triads/7ths to show</div>
      )}
    </div>
  );
}
