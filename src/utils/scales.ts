import { NOTES } from './notes';
import type { Note } from './notes';

export const SCALE_CATEGORIES = [
  'Diatonic Modes',
  'Minor Variants',
  'Pentatonic',
  'Blues',
  'Jazz',
  'Symmetric',
  'World / Exotic',
] as const;

export type ScaleCategory = typeof SCALE_CATEGORIES[number];

export interface ScaleDefinition {
  id: string;
  label: string;
  category: ScaleCategory;
  // Semitone intervals from the root
  intervals: number[];
  // Named scale-degree label per interval (root is "R")
  degrees: string[];
}

export const SCALES: ScaleDefinition[] = [
  // Diatonic Modes
  { id: 'major', label: 'Major (Ionian)', category: 'Diatonic Modes', intervals: [0, 2, 4, 5, 7, 9, 11], degrees: ['R', '2', '3', '4', '5', '6', '7'] },
  { id: 'dorian', label: 'Dorian', category: 'Diatonic Modes', intervals: [0, 2, 3, 5, 7, 9, 10], degrees: ['R', '2', 'b3', '4', '5', '6', 'b7'] },
  { id: 'phrygian', label: 'Phrygian', category: 'Diatonic Modes', intervals: [0, 1, 3, 5, 7, 8, 10], degrees: ['R', 'b2', 'b3', '4', '5', 'b6', 'b7'] },
  { id: 'lydian', label: 'Lydian', category: 'Diatonic Modes', intervals: [0, 2, 4, 6, 7, 9, 11], degrees: ['R', '2', '3', '#4', '5', '6', '7'] },
  { id: 'mixolydian', label: 'Mixolydian', category: 'Diatonic Modes', intervals: [0, 2, 4, 5, 7, 9, 10], degrees: ['R', '2', '3', '4', '5', '6', 'b7'] },
  { id: 'minor', label: 'Natural Minor (Aeolian)', category: 'Diatonic Modes', intervals: [0, 2, 3, 5, 7, 8, 10], degrees: ['R', '2', 'b3', '4', '5', 'b6', 'b7'] },
  { id: 'locrian', label: 'Locrian', category: 'Diatonic Modes', intervals: [0, 1, 3, 5, 6, 8, 10], degrees: ['R', 'b2', 'b3', '4', 'b5', 'b6', 'b7'] },

  // Minor Variants
  { id: 'harmonic-minor', label: 'Harmonic Minor', category: 'Minor Variants', intervals: [0, 2, 3, 5, 7, 8, 11], degrees: ['R', '2', 'b3', '4', '5', 'b6', '7'] },
  { id: 'melodic-minor', label: 'Melodic Minor', category: 'Minor Variants', intervals: [0, 2, 3, 5, 7, 9, 11], degrees: ['R', '2', 'b3', '4', '5', '6', '7'] },
  { id: 'harmonic-major', label: 'Harmonic Major', category: 'Minor Variants', intervals: [0, 2, 4, 5, 7, 8, 11], degrees: ['R', '2', '3', '4', '5', 'b6', '7'] },
  { id: 'dorian-sharp4', label: 'Dorian #4', category: 'Minor Variants', intervals: [0, 2, 3, 6, 7, 9, 10], degrees: ['R', '2', 'b3', '#4', '5', '6', 'b7'] },
  { id: 'phrygian-dominant', label: 'Phrygian Dominant', category: 'Minor Variants', intervals: [0, 1, 4, 5, 7, 8, 10], degrees: ['R', 'b2', '3', '4', '5', 'b6', 'b7'] },
  { id: 'lydian-augmented', label: 'Lydian Augmented', category: 'Minor Variants', intervals: [0, 2, 4, 6, 8, 9, 11], degrees: ['R', '2', '3', '#4', '#5', '6', '7'] },
  { id: 'lydian-dominant', label: 'Lydian Dominant', category: 'Minor Variants', intervals: [0, 2, 4, 6, 7, 9, 10], degrees: ['R', '2', '3', '#4', '5', '6', 'b7'] },
  { id: 'super-locrian', label: 'Super Locrian (Altered)', category: 'Minor Variants', intervals: [0, 1, 3, 4, 6, 8, 10], degrees: ['R', 'b2', 'b3', '3', 'b5', 'b6', 'b7'] },
  { id: 'hungarian-minor', label: 'Hungarian Minor', category: 'Minor Variants', intervals: [0, 2, 3, 6, 7, 8, 11], degrees: ['R', '2', 'b3', '#4', '5', 'b6', '7'] },
  { id: 'neapolitan-minor', label: 'Neapolitan Minor', category: 'Minor Variants', intervals: [0, 1, 3, 5, 7, 8, 11], degrees: ['R', 'b2', 'b3', '4', '5', 'b6', '7'] },
  { id: 'neapolitan-major', label: 'Neapolitan Major', category: 'Minor Variants', intervals: [0, 1, 3, 5, 7, 9, 11], degrees: ['R', 'b2', 'b3', '4', '5', '6', '7'] },
  { id: 'double-harmonic', label: 'Double Harmonic', category: 'Minor Variants', intervals: [0, 1, 4, 5, 7, 8, 11], degrees: ['R', 'b2', '3', '4', '5', 'b6', '7'] },

  // Pentatonic
  { id: 'major-pentatonic', label: 'Major Pentatonic', category: 'Pentatonic', intervals: [0, 2, 4, 7, 9], degrees: ['R', '2', '3', '5', '6'] },
  { id: 'minor-pentatonic', label: 'Minor Pentatonic', category: 'Pentatonic', intervals: [0, 3, 5, 7, 10], degrees: ['R', 'b3', '4', '5', 'b7'] },
  { id: 'hirajoshi', label: 'Hirajoshi', category: 'Pentatonic', intervals: [0, 2, 3, 7, 8], degrees: ['R', '2', 'b3', '5', 'b6'] },
  { id: 'in-sen', label: 'In-Sen', category: 'Pentatonic', intervals: [0, 1, 5, 7, 10], degrees: ['R', 'b2', '4', '5', 'b7'] },
  { id: 'iwato', label: 'Iwato', category: 'Pentatonic', intervals: [0, 1, 5, 6, 10], degrees: ['R', 'b2', '4', 'b5', 'b7'] },
  { id: 'kumoi', label: 'Kumoi', category: 'Pentatonic', intervals: [0, 2, 3, 7, 9], degrees: ['R', '2', 'b3', '5', '6'] },
  { id: 'pelog-selisir', label: 'Pelog Selisir', category: 'Pentatonic', intervals: [0, 1, 3, 7, 8], degrees: ['R', 'b2', 'b3', '5', 'b6'] },
  { id: 'egyptian', label: 'Egyptian Pentatonic', category: 'Pentatonic', intervals: [0, 2, 5, 7, 10], degrees: ['R', '2', '4', '5', 'b7'] },
  { id: 'ritusen', label: 'Ritusen Pentatonic', category: 'Pentatonic', intervals: [0, 2, 5, 7, 9], degrees: ['R', '2', '4', '5', '6'] },

  // Blues
  { id: 'blues', label: 'Blues', category: 'Blues', intervals: [0, 3, 5, 6, 7, 10], degrees: ['R', 'b3', '4', 'b5', '5', 'b7'] },

  // Jazz
  { id: 'bebop-dominant', label: 'Bebop Dominant', category: 'Jazz', intervals: [0, 2, 4, 5, 7, 9, 10, 11], degrees: ['R', '2', '3', '4', '5', '6', 'b7', '7'] },
  { id: 'bebop-major', label: 'Bebop Major', category: 'Jazz', intervals: [0, 2, 4, 5, 7, 8, 9, 11], degrees: ['R', '2', '3', '4', '5', '#5', '6', '7'] },

  // Symmetric
  { id: 'whole-tone', label: 'Whole Tone', category: 'Symmetric', intervals: [0, 2, 4, 6, 8, 10], degrees: ['R', '2', '3', '#4', '#5', 'b7'] },
  { id: 'chromatic', label: 'Chromatic', category: 'Symmetric', intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], degrees: ['R', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7'] },
  { id: 'diminished-wh', label: 'Diminished (Whole-Half)', category: 'Symmetric', intervals: [0, 2, 3, 5, 6, 8, 9, 11], degrees: ['R', '2', 'b3', '4', 'b5', 'b6', '6', '7'] },
  { id: 'diminished-hw', label: 'Diminished (Half-Whole)', category: 'Symmetric', intervals: [0, 1, 3, 4, 6, 7, 9, 10], degrees: ['R', 'b2', 'b3', '3', '#4', '5', '6', 'b7'] },

  // World / Exotic
  { id: 'spanish-8tone', label: '8-Tone Spanish', category: 'World / Exotic', intervals: [0, 1, 3, 4, 5, 6, 8, 10], degrees: ['R', 'b2', 'b3', '3', '4', 'b5', 'b6', 'b7'] },
  { id: 'bhairav', label: 'Bhairav', category: 'World / Exotic', intervals: [0, 1, 4, 5, 7, 8, 11], degrees: ['R', 'b2', '3', '4', '5', 'b6', '7'] },
  { id: 'pelog-pengenter', label: 'Pelog Pengenter', category: 'World / Exotic', intervals: [0, 1, 3, 6, 7, 9], degrees: ['R', 'b2', 'b3', '#4', '5', '6'] },
  { id: 'enigmatic', label: 'Enigmatic', category: 'World / Exotic', intervals: [0, 1, 4, 6, 8, 10, 11], degrees: ['R', 'b2', '3', '#4', '#5', 'b7', '7'] },
  { id: 'prometheus', label: 'Prometheus', category: 'World / Exotic', intervals: [0, 2, 4, 6, 9, 10], degrees: ['R', '2', '3', '#4', '6', 'b7'] },
  { id: 'zirafkend', label: 'Zirafkend', category: 'World / Exotic', intervals: [0, 2, 3, 5, 7, 8, 9, 11], degrees: ['R', '2', 'b3', '4', '5', 'b6', '6', '7'] },
];

export function getScaleNotes(root: Note, scaleId: string): Note[] {
  const scale = SCALES.find(s => s.id === scaleId);
  if (!scale) return [];
  const rootIndex = NOTES.indexOf(root);
  return scale.intervals.map(interval => NOTES[(rootIndex + interval) % 12]);
}

export function getScaleDegrees(scaleId: string): string[] {
  return SCALES.find(s => s.id === scaleId)?.degrees ?? [];
}

// Step pattern between consecutive scale degrees (W = whole step, H = half
// step, WH = augmented second / minor third gap).
export function getScaleSteps(scaleId: string): string[] {
  const scale = SCALES.find(s => s.id === scaleId);
  if (!scale) return [];
  const intervals = [...scale.intervals, 12];
  const steps: string[] = [];
  for (let i = 0; i < intervals.length - 1; i++) {
    const diff = intervals[i + 1] - intervals[i];
    if (diff === 1) steps.push('H');
    else if (diff === 2) steps.push('W');
    else if (diff === 3) steps.push('WH');
    else steps.push(`${diff}s`);
  }
  return steps;
}
