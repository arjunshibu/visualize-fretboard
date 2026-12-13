import { useState, useEffect, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import { useHandedness } from './hooks/useHandedness';
import { Fretboard } from './components/Fretboard';
import { NotePalette } from './components/NotePalette';
import { TuningPalette } from './components/TuningPalette';
import { ScalePalette } from './components/ScalePalette';
import { useTuning } from './hooks/useTuning';
import type { Note, Highlight } from './utils/notes';
import { getScaleNotes } from './utils/scales';
import './App.css';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { handedness, setHandedness } = useHandedness();
  const { tuning, setStringTuning, resetTuning, applyTuning } = useTuning();
  const [highlight, setHighlight] = useState<Highlight>(null);

  const handleNoteClick = useCallback((note: Note) => {
    setHighlight(prev => (prev?.kind === 'note' && prev.note === note) ? null : { kind: 'note', note });
  }, []);

  const handleScaleChange = useCallback((root: Note, scaleId: string | null) => {
    if (!scaleId) {
      setHighlight(null);
      return;
    }
    setHighlight({ kind: 'scale', root, scaleId, notes: getScaleNotes(root, scaleId) });
  }, []);

  const clearSelection = useCallback(() => {
    setHighlight(null);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearSelection();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [clearSelection]);

  return (
    <div className="app" onClick={clearSelection}>
      <header className="header" onClick={(e) => e.stopPropagation()}>
        <div className="header-left">
          <h1 className="title">Fretboard</h1>
          <span className="subtitle">Guitar Note Visualizer</span>
        </div>
        
        <div className="controls">
          <div className="control-group">
            <label htmlFor="handedness" className="control-label">Orientation</label>
            <select
              id="handedness"
              value={handedness}
              onChange={(e) => setHandedness(e.target.value as 'left' | 'right')}
              className="select"
            >
              <option value="right">Right-handed</option>
              <option value="left">Left-handed</option>
            </select>
          </div>
          
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="main">
        <div className="fretboard-container">
          <Fretboard
            highlight={highlight}
            onNoteClick={handleNoteClick}
            handedness={handedness}
            tuning={tuning}
          />
        </div>

        <div className="palettes-container">
          <NotePalette
            selectedNote={highlight?.kind === 'note' ? highlight.note : null}
            onNoteClick={handleNoteClick}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          />

          <ScalePalette
            activeScaleId={highlight?.kind === 'scale' ? highlight.scaleId : null}
            onChange={handleScaleChange}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          />

          <TuningPalette
            tuning={tuning}
            onTuningChange={setStringTuning}
            onApplyTuning={applyTuning}
            onReset={resetTuning}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          />
        </div>

        <p className="hint">
          Click any note or pick a scale to highlight its positions • Press <kbd>Esc</kbd> to clear
        </p>
      </main>
    </div>
  );
}

export default App;
