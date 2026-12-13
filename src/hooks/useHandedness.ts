import { useState, useEffect } from 'react';
import type { Handedness } from '../utils/notes';

export function useHandedness() {
  const [handedness, setHandedness] = useState<Handedness>(() => {
    const saved = localStorage.getItem('fretboard-handedness');
    return (saved as Handedness) || 'left';
  });

  useEffect(() => {
    localStorage.setItem('fretboard-handedness', handedness);
  }, [handedness]);

  return { handedness, setHandedness };
}

