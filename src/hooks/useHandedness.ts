import { useState, useEffect } from 'react';

export type Handedness = 'right' | 'left';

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

