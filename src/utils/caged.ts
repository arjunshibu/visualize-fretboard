import { getNoteAtPosition } from './notes';
import type { Note } from './notes';
import { SCALES } from './scales';

// Scales with a well-known, verifiable 5-box position pattern (one scale
// degree per box, since pentatonic scales have exactly 5 notes per octave).
export const CAGED_SCALE_IDS = ['major-pentatonic', 'minor-pentatonic'];

export const CAGED_BOX_NUMBERS = [1, 2, 3, 4, 5];

/**
 * Fret ranges (inclusive, same window applied to every string) covered by a
 * single box position, repeated at every octave across the fretboard.
 *
 * Box boundaries are derived directly from where each scale degree falls on
 * the lowest string relative to the root, rather than from a memorized tab
 * diagram, so they are guaranteed consistent with the scale notes actually
 * highlighted elsewhere in the app.
 */
export function getCagedBoxFretRanges(root: Note, scaleId: string, box: number, tuning: Note[]): [number, number][] {
  const scale = SCALES.find(s => s.id === scaleId);
  if (!scale) return [];

  const intervals = scale.intervals;
  const n = intervals.length;
  const idx = box - 1;
  if (idx < 0 || idx >= n) return [];

  let rootFret0 = -1;
  for (let f = 0; f <= 11; f++) {
    if (getNoteAtPosition(0, f, tuning) === root) {
      rootFret0 = f;
      break;
    }
  }
  if (rootFret0 === -1) return [];

  const degreeFrets = intervals.map(iv => rootFret0 + iv);
  const fretMinBase = degreeFrets[idx];
  const fretMaxBase = idx < n - 1 ? degreeFrets[idx + 1] : degreeFrets[0] + 12;

  const ranges: [number, number][] = [];
  for (let cycle = -1; cycle <= 2; cycle++) {
    const shift = cycle * 12;
    const fretMin = fretMinBase + shift;
    const fretMax = fretMaxBase + shift;
    if (fretMax < 0 || fretMin > 24) continue;
    ranges.push([Math.max(0, fretMin), Math.min(24, fretMax)]);
  }
  return ranges;
}
