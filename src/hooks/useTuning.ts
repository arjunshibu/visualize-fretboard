import { useState, useEffect } from 'react';
import { STANDARD_TUNING, type Note } from '../utils/notes';

const STORAGE_KEY = 'fretboard-tuning-state';

interface TuningState {
  tuning: Note[];
  presetId: string;
  presetRoot: Note | null;
}

const DEFAULT_STATE: TuningState = {
  tuning: [...STANDARD_TUNING],
  presetId: 'standard',
  presetRoot: 'E',
};

function loadState(): TuningState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.tuning) && parsed.tuning.length === 6) {
        return {
          tuning: parsed.tuning,
          presetId: typeof parsed.presetId === 'string' ? parsed.presetId : 'custom',
          presetRoot: parsed.presetRoot ?? null,
        };
      }
    }
  } catch (e) {
    console.error('Failed to parse saved tuning', e);
  }
  return DEFAULT_STATE;
}

export function useTuning() {
  const [state, setState] = useState<TuningState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setStringTuning = (stringIndex: number, note: Note) => {
    setState(prev => {
      const newTuning = [...prev.tuning];
      newTuning[stringIndex] = note;
      return { tuning: newTuning, presetId: 'custom', presetRoot: null };
    });
  };

  const applyTuning = (notes: Note[], presetId: string, presetRoot: Note) => {
    setState({ tuning: notes, presetId, presetRoot });
  };

  return {
    tuning: state.tuning,
    presetId: state.presetId,
    presetRoot: state.presetRoot,
    setStringTuning,
    applyTuning,
  };
}
