// All chromatic notes
export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

export type Note = typeof NOTES[number];
export type Handedness = 'left' | 'right';

export type Highlight =
  | { kind: 'note'; note: Note }
  | { kind: 'scale'; root: Note; scaleId: string; notes: Note[] }
  | null;

// Standard tuning: E A D G B E (from low to high / 6th string to 1st string)
// Index 0 = 6th string (low E), Index 5 = 1st string (high E)
export const STANDARD_TUNING: Note[] = ['E', 'A', 'D', 'G', 'B', 'E'];

export const TOTAL_FRETS = 24;
export const TOTAL_STRINGS = 6;

// Fret markers (dots) positions
export const FRET_MARKERS = [1, 3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
export const DOUBLE_FRET_MARKERS = [12, 24];

export interface FretPosition {
  string: number; // 0-5 (0 = low E, 5 = high E)
  fret: number;   // 0-24 (0 = open string)
  note: Note;
}

/**
 * Get the note at a specific string and fret position
 */
export function getNoteAtPosition(stringIndex: number, fret: number, tuning: Note[] = STANDARD_TUNING): Note {
  const openNote = tuning[stringIndex];
  const openNoteIndex = NOTES.indexOf(openNote);
  const noteIndex = (openNoteIndex + fret) % 12;
  return NOTES[noteIndex];
}

/**
 * Generate all fret positions for the entire fretboard
 */
export function generateFretboard(tuning: Note[] = STANDARD_TUNING): FretPosition[] {
  const positions: FretPosition[] = [];
  
  for (let string = 0; string < TOTAL_STRINGS; string++) {
    for (let fret = 0; fret <= TOTAL_FRETS; fret++) {
      positions.push({
        string,
        fret,
        note: getNoteAtPosition(string, fret, tuning),
      });
    }
  }
  
  return positions;
}

/**
 * Get all positions of a specific note on the fretboard
 */
export function getPositionsForNote(note: Note, tuning: Note[] = STANDARD_TUNING): FretPosition[] {
  return generateFretboard(tuning).filter(pos => pos.note === note);
}

