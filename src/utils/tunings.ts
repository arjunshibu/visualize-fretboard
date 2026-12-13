import { NOTES } from './notes';
import type { Note } from './notes';

export interface TuningFamily {
  id: string;
  label: string;
  // Semitone offset of each string from the lowest string, low to high
  intervals: number[];
  // Default root note (the note the lowest string sounds) for this family
  defaultRoot: Note;
}

export const TUNING_FAMILIES: TuningFamily[] = [
  { id: 'standard', label: 'Standard', intervals: [0, 5, 10, 15, 19, 24], defaultRoot: 'E' },
  { id: 'half-step-down', label: 'Half-Step Down', intervals: [0, 5, 10, 15, 19, 24], defaultRoot: 'D#' },
  { id: 'full-step-down', label: 'Full-Step Down', intervals: [0, 5, 10, 15, 19, 24], defaultRoot: 'D' },
  { id: 'drop-d', label: 'Drop', intervals: [0, 7, 12, 17, 21, 26], defaultRoot: 'D' },
  { id: 'open-g', label: 'Open G', intervals: [0, 5, 12, 17, 21, 24], defaultRoot: 'D' },
  { id: 'open-d', label: 'Open D', intervals: [0, 7, 12, 16, 19, 24], defaultRoot: 'D' },
  { id: 'open-e', label: 'Open E', intervals: [0, 7, 12, 16, 19, 24], defaultRoot: 'E' },
  { id: 'dadgad', label: 'DADGAD', intervals: [0, 7, 12, 17, 19, 24], defaultRoot: 'D' },
];

/**
 * Build a full 6-string tuning (low to high) from a family shape and a root note
 * (the note the lowest string should sound).
 */
export function buildTuning(family: TuningFamily, rootNote: Note): Note[] {
  const rootIndex = NOTES.indexOf(rootNote);
  return family.intervals.map(interval => NOTES[(rootIndex + interval) % 12]);
}
