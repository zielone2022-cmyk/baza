import React, { useState, useEffect } from 'react';
import { Note } from '../types';
import { Plus, X, Trash2 } from 'lucide-react';

interface StickyNotesProps {
  onClose: () => void;
}

const StickyNotes: React.FC<StickyNotesProps> = ({ onClose }) => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('my_sticky_notes');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', content: 'Kupić mleko i kawę', x: 50, y: 50, color: 'bg-yellow-200', rotation: -2 },
      { id: '2', content: 'Spotkanie z zespołem o 14:00', x: 300, y: 100, color: 'bg-yellow-300', rotation: 1 },
    ];
  });

  useEffect(() => {
    localStorage.setItem('my_sticky_notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      content: 'Nowa notatka...',
      x: Math.random() * 200,
      y: Math.random() * 200,
      color: Math.random() > 0.5 ? 'bg-yellow-200' : 'bg-yellow-300',
      rotation: Math.random() * 6 - 3, // Random rotation between -3 and 3
    };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const updateNoteContent = (id: string, newContent: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, content: newContent } : n));
  };

  return (
    <div className="flex flex-col h-full w-full bg-stone-800 relative overflow-hidden">
      {/* Header */}
      <div className="h-14 bg-stone-900 flex items-center justify-between px-6 border-b border-stone-700 shadow-md z-10">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center text-stone-900 font-bold font-serif">N</div>
            <h1 className="text-xl font-semibold text-stone-100">Notatki</h1>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={addNote}
            className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-stone-900 px-4 py-2 rounded-md font-medium transition-colors"
          >
            <Plus size={18} />
            Dodaj notatkę
          </button>
          <button 
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white hover:bg-stone-700 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 p-8 overflow-y-auto relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {notes.map((note) => (
            <div
                key={note.id}
                className={`relative group ${note.color} p-4 shadow-xl transition-transform hover:scale-105 hover:z-10`}
                style={{
                    minHeight: '200px',
                    transform: `rotate(${note.rotation}deg)`,
                }}
            >
                {/* Pin effect */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-500 shadow-sm border border-red-700 opacity-90"></div>

                <textarea
                    value={note.content}
                    onChange={(e) => updateNoteContent(note.id, e.target.value)}
                    className={`w-full h-full bg-transparent resize-none border-none focus:ring-0 text-stone-800 text-lg handwritten leading-relaxed outline-none`}
                    spellCheck={false}
                />
                
                <button
                    onClick={() => deleteNote(note.id)}
                    className="absolute bottom-2 right-2 p-2 text-stone-600 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-600 hover:bg-black/10 rounded"
                    title="Usuń notatkę"
                >
                    <Trash2 size={18} />
                </button>
            </div>
            ))}
            
            {/* Add placeholder if empty */}
            {notes.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center text-stone-500 mt-20">
                    <p className="text-xl mb-4">Tablica jest pusta</p>
                    <button onClick={addNote} className="text-yellow-500 hover:underline">Dodaj pierwszą notatkę</button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default StickyNotes;