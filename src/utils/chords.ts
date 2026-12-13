import { NOTES } from './notes';
import type { Note } from './notes';
import { SCALES, getScaleNotes } from './scales';

export interface ChordQuality {
  id: string;
  label: string;
  // Compact symbol appended to the root note name, e.g. "m7b5"
  symbol: string;
  // Semitone intervals from the root
  intervals: number[];
  // Named chord-tone label per interval (root is "R")
  degrees: string[];
}

export const CHORD_QUALITIES: ChordQuality[] = [
  { id: 'major', label: 'Major', symbol: '', intervals: [0, 4, 7], degrees: ['R', '3', '5'] },
  { id: 'minor', label: 'Minor', symbol: 'm', intervals: [0, 3, 7], degrees: ['R', 'b3', '5'] },
  { id: 'diminished', label: 'Diminished', symbol: 'dim', intervals: [0, 3, 6], degrees: ['R', 'b3', 'b5'] },
  { id: 'augmented', label: 'Augmented', symbol: 'aug', intervals: [0, 4, 8], degrees: ['R', '3', '#5'] },
  { id: 'sus2', label: 'Sus2', symbol: 'sus2', intervals: [0, 2, 7], degrees: ['R', '2', '5'] },
  { id: 'sus4', label: 'Sus4', symbol: 'sus4', intervals: [0, 5, 7], degrees: ['R', '4', '5'] },
  { id: 'major7', label: 'Major 7', symbol: 'maj7', intervals: [0, 4, 7, 11], degrees: ['R', '3', '5', '7'] },
  { id: 'minor7', label: 'Minor 7', symbol: 'm7', intervals: [0, 3, 7, 10], degrees: ['R', 'b3', '5', 'b7'] },
  { id: 'dominant7', label: 'Dominant 7', symbol: '7', intervals: [0, 4, 7, 10], degrees: ['R', '3', '5', 'b7'] },
  { id: 'minor7b5', label: 'Minor 7b5', symbol: 'm7b5', intervals: [0, 3, 6, 10], degrees: ['R', 'b3', 'b5', 'b7'] },
  { id: 'diminished7', label: 'Diminished 7', symbol: 'dim7', intervals: [0, 3, 6, 9], degrees: ['R', 'b3', 'b5', 'bb7'] },
  { id: 'minor-major7', label: 'Minor Major 7', symbol: 'm(maj7)', intervals: [0, 3, 7, 11], degrees: ['R', 'b3', '5', '7'] },
  { id: 'augmented-major7', label: 'Augmented Major 7', symbol: 'aug(maj7)', intervals: [0, 4, 8, 11], degrees: ['R', '3', '#5', '7'] },
];

export function getChordNotes(root: Note, chordId: string): Note[] {
  const chord = CHORD_QUALITIES.find(c => c.id === chordId);
  if (!chord) return [];
  const rootIndex = NOTES.indexOf(root);
  return chord.intervals.map(interval => NOTES[(rootIndex + interval) % 12]);
}

export function getChordDegrees(chordId: string): string[] {
  return CHORD_QUALITIES.find(c => c.id === chordId)?.degrees ?? [];
}

export function formatChordSymbol(root: Note, chordId: string): string {
  const chord = CHORD_QUALITIES.find(c => c.id === chordId);
  return chord ? `${root}${chord.symbol}` : root;
}

function matchChordQuality(chordNotes: Note[]): string | null {
  const rootIndex = NOTES.indexOf(chordNotes[0]);
  const intervals = chordNotes.map(note => (NOTES.indexOf(note) - rootIndex + 12) % 12);
  const match = CHORD_QUALITIES.find(q =>
    q.intervals.length === intervals.length && q.intervals.every((v, i) => v === intervals[i])
  );
  return match?.id ?? null;
}

export interface DiatonicChord {
  degree: number; // 1-based scale degree
  root: Note;
  triadId: string | null;
  seventhId: string | null;
}

// Chords built by stacking thirds on each degree of a 7-note scale.
// Returns an empty list for scales that don't have exactly 7 notes, since
// stacking thirds by scale-degree index isn't a meaningful operation for
// pentatonic, blues, symmetric or other non-7-note scales.
export function getDiatonicChords(root: Note, scaleId: string): DiatonicChord[] {
  const scale = SCALES.find(s => s.id === scaleId);
  if (!scale || scale.intervals.length !== 7) return [];

  const notes = getScaleNotes(root, scaleId);
  const n = notes.length;

  return notes.map((degreeRoot, i) => {
    const triadNotes = [notes[i], notes[(i + 2) % n], notes[(i + 4) % n]];
    const seventhNotes = [...triadNotes, notes[(i + 6) % n]];
    return {
      degree: i + 1,
      root: degreeRoot,
      triadId: matchChordQuality(triadNotes),
      seventhId: matchChordQuality(seventhNotes),
    };
  });
}
