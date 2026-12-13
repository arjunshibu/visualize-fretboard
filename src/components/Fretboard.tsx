import { useMemo } from 'react';
import {
  TOTAL_FRETS,
  TOTAL_STRINGS,
  FRET_MARKERS,
  DOUBLE_FRET_MARKERS,
  getNoteAtPosition,
} from '../utils/notes';
import type { Note, Handedness, Highlight } from '../utils/notes';
import { getScaleDegrees } from '../utils/scales';
import { getChordDegrees } from '../utils/chords';
import './Fretboard.css';

interface FretboardProps {
  highlight: Highlight;
  showDegrees: boolean;
  // Inclusive fret ranges (applied to every string) a selected CAGED/box
  // position restricts highlighting to. Null means no restriction.
  cagedRanges: [number, number][] | null;
  onNoteClick: (note: Note) => void;
  handedness: Handedness;
  tuning: Note[];
}

export function Fretboard({ highlight, showDegrees, cagedRanges, onNoteClick, handedness, tuning }: FretboardProps) {
  // Frets 1-24 (the actual frets after the nut)
  const frets = useMemo(() => 
    Array.from({ length: TOTAL_FRETS }, (_, i) => i + 1),
    []
  );

  // Generate string indices (0 = low E, 5 = high E)
  // For display: we reverse so high E (index 5) is at top
  const strings = useMemo(() => 
    Array.from({ length: TOTAL_STRINGS }, (_, i) => i).reverse(),
    []
  );

  const getDegreeLabel = (note: Note): string | null => {
    if (highlight?.kind === 'scale') {
      const idx = highlight.notes.indexOf(note);
      return idx === -1 ? null : getScaleDegrees(highlight.scaleId)[idx];
    }
    if (highlight?.kind === 'chord') {
      const idx = highlight.notes.indexOf(note);
      return idx === -1 ? null : getChordDegrees(highlight.chordId)[idx];
    }
    return null;
  };

  const isWithinCagedRanges = (fret: number) =>
    !cagedRanges || cagedRanges.some(([min, max]) => fret >= min && fret <= max);

  const renderNote = (stringIndex: number, fret: number) => {
    const note = getNoteAtPosition(stringIndex, fret, tuning);
    const isHighlighted = highlight !== null && isWithinCagedRanges(fret) &&
      (highlight.kind === 'note' ? highlight.note === note : highlight.notes.includes(note));
    const isRoot = (highlight?.kind === 'scale' || highlight?.kind === 'chord') && highlight.root === note && isWithinCagedRanges(fret);
    const isDimmed = highlight !== null && !isHighlighted;
    const label = (showDegrees && isHighlighted) ? getDegreeLabel(note) : null;

    return (
      <button
        className={`note ${isHighlighted ? 'highlighted' : ''} ${isRoot ? 'root' : ''} ${isDimmed ? 'dimmed' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onNoteClick(note);
        }}
        aria-label={`${note} on string ${stringIndex + 1}, fret ${fret}`}
      >
        {label ?? note}
      </button>
    );
  };

  return (
    <div className={`fretboard ${handedness}`}>
      {/* Fret numbers row */}
      <div className="fret-numbers">
        <div className="open-fret-spacer"></div>
        <div className="nut-spacer"></div>
        {frets.map(fret => (
          <div key={fret} className="fret-number">
            {fret}
          </div>
        ))}
      </div>

      {/* Fretboard body */}
      <div className="fretboard-row">
        {/* Open strings section (fret 0) */}
        <div className="open-strings">
          {strings.map(stringIndex => (
            <div key={stringIndex} className="open-note-cell">
              {renderNote(stringIndex, 0)}
            </div>
          ))}
        </div>

        {/* Nut */}
        <div className="nut"></div>

        {/* Fretboard body (frets 1-24) */}
        <div className="fretboard-body">
          {/* Fret columns container */}
          <div className="frets-container">
            {/* Strings with notes */}
            <div className="strings">
              {strings.map(stringIndex => (
                <div key={stringIndex} className="string-row">
                  {/* String line */}
                  <div 
                    className="string-line"
                    style={{
                      height: `${2 + (5 - stringIndex) * 0.8}px`
                    }}
                  ></div>
                  
                  {/* Notes on this string */}
                  <div className="notes-row">
                    {frets.map(fret => (
                      <div key={fret} className="fret-cell">
                        {renderNote(stringIndex, fret)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Fret wires */}
            <div className="fret-wires">
              {frets.map(fret => (
                <div key={fret} className="fret-wire-cell">
                  <div className="fret-wire"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fret markers row (below fretboard) */}
      <div className="fret-markers-row">
        <div className="open-fret-spacer"></div>
        <div className="nut-spacer"></div>
        {frets.map(fret => (
          <div key={fret} className="fret-marker-cell">
            {FRET_MARKERS.includes(fret) && (
              DOUBLE_FRET_MARKERS.includes(fret) ? (
                <div className="marker-group">
                  <div className="marker"></div>
                  <div className="marker"></div>
                </div>
              ) : (
                <div className="marker"></div>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
