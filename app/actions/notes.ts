'use server';

import connectDB from '@/lib/mongodb';
import Note from '@/models/Note';
import { INote } from '@/types/note';
import { revalidatePath } from 'next/cache';

/**
 * Server Actions for Notes CRUD Operations
 * These functions run on the server and can be called directly from client components
 */

/**
 * Get all notes from the database
 * @returns Array of notes sorted by creation date (newest first)
 */
export async function getNotes(): Promise<INote[]> {
  try {
    await connectDB();
    const notes = await Note.find({}).sort({ createdAt: -1 }).lean();
    
    // Convert MongoDB documents to plain objects
    return JSON.parse(JSON.stringify(notes));
  } catch (error) {
    console.error('Error fetching notes:', error);
    throw new Error('Failed to fetch notes');
  }
}

/**
 * Create a new note
 * @param title - Note title (required)
 * @param content - Note content (required)
 * @returns Created note object
 */
export async function createNote(title: string, content: string): Promise<INote> {
  try {
    // Validation
    if (!title || !title.trim()) {
      throw new Error('Title is required');
    }
    if (!content || !content.trim()) {
      throw new Error('Content is required');
    }

    await connectDB();
    
    const note = new Note({
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date(),
    });

    const savedNote = await note.save();
    
    // Revalidate the path to refresh the UI
    revalidatePath('/');
    
    return JSON.parse(JSON.stringify(savedNote));
  } catch (error: any) {
    console.error('Error creating note:', error);
    throw new Error(error.message || 'Failed to create note');
  }
}

/**
 * Update an existing note
 * @param id - Note ID
 * @param title - Updated title
 * @param content - Updated content
 * @returns Updated note object
 */
export async function updateNote(id: string, title: string, content: string): Promise<INote> {
  try {
    // Validation
    if (!id) {
      throw new Error('Note ID is required');
    }
    if (!title || !title.trim()) {
      throw new Error('Title is required');
    }
    if (!content || !content.trim()) {
      throw new Error('Content is required');
    }

    await connectDB();
    
    const note = await Note.findByIdAndUpdate(
      id,
      {
        title: title.trim(),
        content: content.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!note) {
      throw new Error('Note not found');
    }

    // Revalidate the path to refresh the UI
    revalidatePath('/');
    
    return JSON.parse(JSON.stringify(note));
  } catch (error: any) {
    console.error('Error updating note:', error);
    throw new Error(error.message || 'Failed to update note');
  }
}

/**
 * Delete a note
 * @param id - Note ID to delete
 * @returns Success message
 */
export async function deleteNote(id: string): Promise<{ success: boolean; message: string }> {
  try {
    if (!id) {
      throw new Error('Note ID is required');
    }

    await connectDB();
    
    const note = await Note.findByIdAndDelete(id);

    if (!note) {
      throw new Error('Note not found');
    }

    // Revalidate the path to refresh the UI
    revalidatePath('/');
    
    return { success: true, message: 'Note deleted successfully' };
  } catch (error: any) {
    console.error('Error deleting note:', error);
    throw new Error(error.message || 'Failed to delete note');
  }
}
