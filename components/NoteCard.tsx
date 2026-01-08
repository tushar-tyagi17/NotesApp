'use client';
// @ts-nocheck

import { INote } from '@/types/note';
import { useState } from 'react';
import { deleteNote } from '@/app/actions/notes';

interface NoteCardProps {
  note: INote;
  onEdit: (note: INote) => void;
  onDelete: () => void;
}

/**
 * NoteCard Component
 * Displays a single note with edit and delete actions
 */
export default function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Format the creation date
  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Handle delete with confirmation
  const handleDelete = async () => {
    if (!showConfirm) {
      setShowConfirm(true);
      return;
    }

    setIsDeleting(true);
    try {
      await deleteNote(note._id);
      onDelete();
    } catch (error: any) {
      alert(error.message || 'Failed to delete note');
    } finally {
      setIsDeleting(false);
      setShowConfirm(false);
    }
  };

  // Cancel delete confirmation
  const cancelDelete = () => {
    setShowConfirm(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 flex-1">
          {note.title}
        </h3>
        <div className="flex gap-2 ml-4">
          <button
            onClick={() => onEdit(note)}
            className="px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors"
            aria-label="Edit note"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              showConfirm
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20'
            } ${isDeleting ? 'opacity-50 cursor-not-allowed' : ''}`}
            aria-label="Delete note"
          >
            {isDeleting ? 'Deleting...' : showConfirm ? 'Confirm' : 'Delete'}
          </button>
          {showConfirm && (
            <button
              onClick={cancelDelete}
              className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
      
      <p className="text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-wrap break-words">
        {note.content}
      </p>
      
      <div className="text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-3">
        Created: {formatDate(note.createdAt)}
      </div>
    </div>
  );
}
