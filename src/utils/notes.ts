// All chromatic notes
export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

export type Note = typeof NOTES[number];
export type Handedness = 'left' | 'right';

export type Highlight =
  | { kind: 'note'; note: Note }
  | { kind: 'scale'; root: Note; scaleId: string; notes: Note[] }
  | { kind: 'chord'; root: Note; chordId: string; notes: Note[] }
  | null;

// Standard tuning: E A D G B E (from low to high / 6th string to 1st string)
// Index 0 = 6th string (low E), Index 5 = 1st string (high E)
export const STANDARD_TUNING: Note[] = ['E', 'A', 'D', 'G', 'B', 'E'];

export const TOTAL_FRETS = 24;
export const TOTAL_STRINGS = 6;

// Fret markers (dots) positions
export const FRET_MARKERS = [1, 3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
export const DOUBLE_FRET_MARKERS = [12, 24];

/**
 * Get the note at a specific string and fret position
 */
export function getNoteAtPosition(stringIndex: number, fret: number, tuning: Note[] = STANDARD_TUNING): Note {
  const openNote = tuning[stringIndex];
  const openNoteIndex = NOTES.indexOf(openNote);
  const noteIndex = (openNoteIndex + fret) % 12;
  return NOTES[noteIndex];
}

