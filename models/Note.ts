import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * Note Document Interface
 * Internal interface for Mongoose document
 */
export interface INoteDocument extends Document {
  title: string;
  content: string;
  createdAt: Date;
}

/**
 * Note Schema
 * Defines the MongoDB schema for Notes collection
 */
const NoteSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // We're handling createdAt manually
  }
);

/**
 * Note Model
 * Export the model, creating it if it doesn't exist
 */
const Note: Model<INoteDocument> = mongoose.models.Note || mongoose.model<INoteDocument>('Note', NoteSchema);

export default Note;
