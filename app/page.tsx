'use client';

import { useState, useEffect } from 'react';
import { INote } from '@/types/note';
import { getNotes } from '@/app/actions/notes';
import NoteForm from '@/components/NoteForm';
import NotesList from '@/components/NotesList';

/**
 * Main Page Component
 * Handles the overall state and UI of the Notes application
 */
export default function Home() {
  const [notes, setNotes] = useState<INote[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingNote, setEditingNote] = useState<INote | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch notes from the server
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const fetchedNotes = await getNotes();
      setNotes(fetchedNotes);
    } catch (error: any) {
      console.error('Error fetching notes:', error);
      alert('Failed to load notes. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  // Load notes on component mount
  useEffect(() => {
    fetchNotes();
  }, []);

  // Handle edit button click
  const handleEdit = (note: INote) => {
    setEditingNote(note);
    setShowForm(true);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle form cancel
  const handleCancel = () => {
    setEditingNote(null);
    setShowForm(false);
  };

  // Handle successful form submission
  const handleFormSuccess = () => {
    setEditingNote(null);
    setShowForm(false);
    fetchNotes(); // Refresh notes list
  };

  // Handle delete success
  const handleDeleteSuccess = () => {
    fetchNotes(); // Refresh notes list
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            📝 Notes App
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Create, edit, and manage your notes with ease
          </p>
        </div>

        {/* Create Note Button / Form */}
        {!showForm ? (
          <div className="mb-8">
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md hover:shadow-lg transition-all duration-200"
            >
              + Create New Note
            </button>
          </div>
        ) : (
          <div className="mb-8">
            <NoteForm
              editingNote={editingNote}
              onCancel={handleCancel}
              onSuccess={handleFormSuccess}
            />
          </div>
        )}

        {/* Notes List */}
        <div>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading notes...</p>
            </div>
          ) : (
            <NotesList
              notes={notes}
              onEdit={handleEdit}
              onDelete={handleDeleteSuccess}
            />
          )}
        </div>
      </div>
    </main>
  );
}
