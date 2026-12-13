import { useState, useEffect } from 'react';
import { STANDARD_TUNING, type Note } from '../utils/notes';

export function useTuning() {
  const [tuning, setTuning] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem('fretboard-tuning');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 6) {
          return parsed as Note[];
        }
      }
    } catch (e) {
      console.error('Failed to parse saved tuning', e);
    }
    return [...STANDARD_TUNING];
  });

  useEffect(() => {
    localStorage.setItem('fretboard-tuning', JSON.stringify(tuning));
  }, [tuning]);

  const setStringTuning = (stringIndex: number, note: Note) => {
    setTuning(prev => {
      const newTuning = [...prev];
      newTuning[stringIndex] = note;
      return newTuning;
    });
  };

  const resetTuning = () => {
    setTuning([...STANDARD_TUNING]);
  };

  const applyTuning = (notes: Note[]) => {
    setTuning(notes);
  };

  return { tuning, setStringTuning, resetTuning, applyTuning };
}
