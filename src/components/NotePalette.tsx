import { NOTES } from '../utils/notes';
import type { Note } from '../utils/notes';
import './NotePalette.css';

interface NotePaletteProps {
  selectedNote: Note | null;
  onNoteClick: (note: Note) => void;
  onClick?: (e: React.MouseEvent) => void;
}

export function NotePalette({ selectedNote, onNoteClick, onClick }: NotePaletteProps) {
  return (
    <div className="note-palette" onClick={onClick}>
      <span className="palette-label">Notes</span>
      <div className="palette-notes">
        {NOTES.map((note) => (
          <button
            key={note}
            className={`palette-note ${selectedNote === note ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onNoteClick(note);
            }}
          >
            {note}
          </button>
        ))}
      </div>
    </div>
  );
}

