# Architecture Overview

## 🏗️ System Architecture

This Notes application follows Next.js 14 App Router architecture with Server Actions for backend operations.

```
┌─────────────────────────────────────────────────────────┐
│                    Client Components                      │
│  (app/page.tsx, components/NoteCard, NoteForm, etc.)    │
└────────────────────┬──────────────────────────────────────┘
                     │
                     │ Server Actions
                     │ (app/actions/notes.ts)
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Server Actions Layer                        │
│  - getNotes()                                            │
│  - createNote()                                          │
│  - updateNote()                                          │
│  - deleteNote()                                          │
└────────────────────┬──────────────────────────────────────┘
                     │
                     │ Mongoose Operations
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Database Layer                              │
│  - MongoDB Connection (lib/mongodb.ts)                   │
│  - Note Model (models/Note.ts)                          │
└────────────────────┬──────────────────────────────────────┘
                     │
                     ▼
              MongoDB Database
```

## 📂 File Structure Explained

### `/app` - Next.js App Router Directory

- **`app/page.tsx`** - Main page component (client-side)
  - Manages application state
  - Handles data fetching
  - Coordinates UI components

- **`app/layout.tsx`** - Root layout
  - Wraps all pages
  - Sets up HTML structure
  - Includes metadata

- **`app/globals.css`** - Global styles
  - Tailwind CSS directives
  - Custom CSS variables
  - Dark mode support

- **`app/actions/notes.ts`** - Server Actions (Backend)
  - Runs on the server only
  - Handles all database operations
  - Type-safe API functions

### `/components` - React Components

- **`NoteCard.tsx`** - Individual note display
  - Shows note title, content, date
  - Edit and Delete buttons
  - Delete confirmation logic

- **`NoteForm.tsx`** - Create/Edit form
  - Handles both create and edit modes
  - Form validation
  - Error handling

- **`NotesList.tsx`** - Notes grid container
  - Renders all notes
  - Empty state handling
  - Responsive grid layout

### `/lib` - Utility Functions

- **`mongodb.ts`** - Database connection
  - Connection pooling
  - Prevents multiple connections
  - Error handling

### `/models` - Database Models

- **`Note.ts`** - Mongoose schema
  - Defines Note structure
  - Validation rules
  - Type definitions

### `/types` - TypeScript Types

- **`note.ts`** - Shared Note interface
  - Used by both client and server
  - Prevents Mongoose import in client

## 🔄 Data Flow

### Creating a Note

```
User Input → NoteForm Component
    ↓
Form Validation (client-side)
    ↓
createNote() Server Action
    ↓
MongoDB Connection
    ↓
Save to Database
    ↓
revalidatePath('/')
    ↓
UI Auto-refreshes
```

### Reading Notes

```
Page Load → getNotes() Server Action
    ↓
MongoDB Connection
    ↓
Query Database (sorted by createdAt)
    ↓
Return JSON data
    ↓
Render NotesList Component
    ↓
Display NoteCard for each note
```

### Updating a Note

```
Click Edit → Pre-fill NoteForm
    ↓
User Modifies → Form Validation
    ↓
updateNote() Server Action
    ↓
MongoDB findByIdAndUpdate
    ↓
revalidatePath('/')
    ↓
UI Updates Instantly
```

### Deleting a Note

```
Click Delete → Show Confirmation
    ↓
User Confirms → deleteNote() Server Action
    ↓
MongoDB findByIdAndDelete
    ↓
revalidatePath('/')
    ↓
Note Removed from UI
```

## 🔐 Security & Best Practices

### Server Actions Security
- All database operations run on the server
- Client never directly accesses MongoDB
- Input validation on both client and server

### Type Safety
- TypeScript throughout the application
- Shared types prevent type mismatches
- Mongoose models isolated from client code

### Error Handling
- Try-catch blocks in all server actions
- User-friendly error messages
- Console logging for debugging

### Performance
- Connection pooling for MongoDB
- `.lean()` queries for faster reads
- `revalidatePath()` for efficient cache updates

## 🎨 UI/UX Features

### Responsive Design
- Mobile-first approach
- Breakpoints: mobile (1 col), tablet (2 cols), desktop (3 cols)
- Touch-friendly buttons

### User Feedback
- Loading spinners during operations
- Success/error messages
- Confirmation dialogs for destructive actions
- Smooth transitions and hover effects

### Accessibility
- Semantic HTML
- ARIA labels on buttons
- Keyboard navigation support
- Color contrast for readability

## 🚀 Deployment Considerations

### Environment Variables
- `MONGODB_URI` must be set in production
- Never commit `.env.local` to git
- Use platform-specific env var settings

### Build Process
- `npm run build` creates optimized production build
- Static pages pre-rendered where possible
- Server components for dynamic content

### Database
- MongoDB Atlas recommended for production
- Connection string securely stored
- IP whitelist configured properly

## 🔧 Customization Points

### Adding Features
1. **Tags/Categories**: Extend Note schema, add filter UI
2. **Search**: Add search server action, implement search bar
3. **Rich Text**: Replace textarea with rich text editor
4. **Images**: Add file upload, store in MongoDB or cloud storage
5. **Sharing**: Add share functionality with unique URLs

### Styling
- Modify `tailwind.config.ts` for theme changes
- Update `app/globals.css` for global styles
- Customize component styles in individual files

### Database Schema
- Modify `models/Note.ts` to add fields
- Update `types/note.ts` for TypeScript types
- Add validation rules as needed
