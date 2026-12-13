import { useState, useEffect } from 'react';

export function useShowDegrees() {
  const [showDegrees, setShowDegrees] = useState<boolean>(() => {
    return localStorage.getItem('fretboard-show-degrees') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('fretboard-show-degrees', String(showDegrees));
  }, [showDegrees]);

  return { showDegrees, setShowDegrees };
}
