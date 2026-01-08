'use client';
// @ts-nocheck

import { INote } from '@/types/note';
import NoteCard from './NoteCard';

interface NotesListProps {
  notes: INote[];
  onEdit: (note: INote) => void;
  onDelete: () => void;
}

/**
 * NotesList Component
 * Displays all notes in a grid layout
 */
export default function NotesList({ notes, onEdit, onDelete }: NotesListProps) {
  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
          No notes yet
        </h3>
        <p className="text-gray-500 dark:text-gray-500">
          Create your first note to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((note) => (
        <div key={note._id}>
          <NoteCard
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}
