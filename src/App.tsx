import { useState, useEffect, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import { useHandedness } from './hooks/useHandedness';
import { useShowDegrees } from './hooks/useShowDegrees';
import { Fretboard } from './components/Fretboard';
import { NotePalette } from './components/NotePalette';
import { TuningPalette } from './components/TuningPalette';
import { ScalePalette } from './components/ScalePalette';
import { ChordPalette } from './components/ChordPalette';
import { DiatonicChordsPalette } from './components/DiatonicChordsPalette';
import { useTuning } from './hooks/useTuning';
import type { Note, Highlight } from './utils/notes';
import { getScaleNotes } from './utils/scales';
import { getChordNotes } from './utils/chords';
import { CAGED_SCALE_IDS, getCagedBoxFretRanges } from './utils/caged';
import './App.css';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { handedness, setHandedness } = useHandedness();
  const { tuning, presetId, presetRoot, setStringTuning, applyTuning } = useTuning();
  const [highlight, setHighlight] = useState<Highlight>(null);
  const { showDegrees, setShowDegrees } = useShowDegrees();
  // The last scale picked in the Scale palette, kept around independently of
  // `highlight` so the diatonic chords panel stays visible (and usable) even
  // after a chord picked from it takes over the fretboard highlight.
  const [activeScale, setActiveScale] = useState<{ root: Note; scaleId: string } | null>(null);
  // CAGED/box position restriction, only meaningful while a pentatonic scale
  // is highlighted; reset whenever the scale/root changes since box
  // boundaries depend on both.
  const [cagedBox, setCagedBox] = useState<number | null>(null);

  const handleNoteClick = useCallback((note: Note) => {
    setActiveScale(null);
    setCagedBox(null);
    setHighlight(prev => (prev?.kind === 'note' && prev.note === note) ? null : { kind: 'note', note });
  }, []);

  const handleScaleChange = useCallback((root: Note, scaleId: string | null) => {
    setCagedBox(null);
    if (!scaleId) {
      setActiveScale(null);
      setHighlight(null);
      return;
    }
    setActiveScale({ root, scaleId });
    setHighlight({ kind: 'scale', root, scaleId, notes: getScaleNotes(root, scaleId) });
  }, []);

  const handleChordChange = useCallback((root: Note, chordId: string | null) => {
    setActiveScale(null);
    setCagedBox(null);
    if (!chordId) {
      setHighlight(null);
      return;
    }
    setHighlight({ kind: 'chord', root, chordId, notes: getChordNotes(root, chordId) });
  }, []);

  // Picking a chord from the diatonic chords panel keeps the originating
  // scale active (unlike picking one from the Chord palette directly), so
  // the panel stays usable for picking other chords from that same scale.
  const handleDiatonicChordSelect = useCallback((root: Note, chordId: string) => {
    setHighlight({ kind: 'chord', root, chordId, notes: getChordNotes(root, chordId) });
  }, []);

  const clearSelection = useCallback(() => {
    setHighlight(null);
    setActiveScale(null);
    setCagedBox(null);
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
          <TuningPalette
            tuning={tuning}
            presetId={presetId}
            presetRoot={presetRoot}
            onTuningChange={setStringTuning}
            onApplyTuning={applyTuning}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          />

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
          
          <div className="control-group">
            <label htmlFor="show-degrees" className="control-label">Degrees</label>
            <input
              id="show-degrees"
              type="checkbox"
              checked={showDegrees}
              onChange={(e) => setShowDegrees(e.target.checked)}
            />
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
            showDegrees={showDegrees}
            cagedRanges={
              highlight?.kind === 'scale' && cagedBox !== null && CAGED_SCALE_IDS.includes(highlight.scaleId)
                ? getCagedBoxFretRanges(highlight.root, highlight.scaleId, cagedBox, tuning)
                : null
            }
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

          <div className="scale-chord-row">
            <ScalePalette
              activeScaleId={activeScale?.scaleId ?? null}
              onChange={handleScaleChange}
              cagedBox={cagedBox}
              onCagedBoxChange={setCagedBox}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            />

            <ChordPalette
              activeChordRoot={highlight?.kind === 'chord' ? highlight.root : null}
              activeChordId={highlight?.kind === 'chord' ? highlight.chordId : null}
              onChange={handleChordChange}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            />
          </div>

          {activeScale && !CAGED_SCALE_IDS.includes(activeScale.scaleId) ? (
            <DiatonicChordsPalette
              root={activeScale.root}
              scaleId={activeScale.scaleId}
              activeChordRoot={highlight?.kind === 'chord' ? highlight.root : null}
              activeChordId={highlight?.kind === 'chord' ? highlight.chordId : null}
              onChordSelect={handleDiatonicChordSelect}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            />
          ) : activeScale && CAGED_SCALE_IDS.includes(activeScale.scaleId) ? (
            <p className="hint">
              Pick a Position (1-5) in the Scale palette to focus on one CAGED position
            </p>
          ) : (
            <p className="hint">
              Click any note, or pick a scale or chord, to highlight its positions • Press <kbd>Esc</kbd> to clear
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
