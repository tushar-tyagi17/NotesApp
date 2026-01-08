# Quick Setup Guide

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up MongoDB

**Option A: MongoDB Atlas (Free Cloud Database)**
1. Visit https://www.mongodb.com/cloud/atlas/register
2. Create a free cluster (M0 Sandbox)
3. Create a database user (remember username/password)
4. Add your IP to whitelist (or use `0.0.0.0/0` for development)
5. Click "Connect" → "Connect your application"
6. Copy the connection string

**Option B: Local MongoDB**
```bash
# Install MongoDB locally, then use:
mongodb://localhost:27017/notesapp
```

### 3. Create Environment File

Create `.env.local` in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string_here
```

**Example for MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/notesapp?retryWrites=true&w=majority
```

**Example for Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/notesapp
```

### 4. Run the Application

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Test the Application

1. Click "Create New Note"
2. Fill in title and content
3. Click "Create Note"
4. Try editing a note
5. Try deleting a note (with confirmation)

## ✅ Verification Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` file created with `MONGODB_URI`
- [ ] MongoDB connection working (check console for "✅ MongoDB Connected")
- [ ] Application runs without errors (`npm run dev`)
- [ ] Can create notes
- [ ] Can view notes
- [ ] Can edit notes
- [ ] Can delete notes

## 🐛 Common Issues

**"Please define the MONGODB_URI"**
- Make sure `.env.local` exists in the root directory
- Check the file name is exactly `.env.local` (not `.env`)

**"Authentication failed"**
- Verify username and password in connection string
- Check IP whitelist in MongoDB Atlas

**"Cannot find module"**
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then `npm install`

**Port 3000 already in use**
- Change port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Customize the UI in `components/` folder
- Modify the Note schema in `models/Note.ts`
- Add features like tags, categories, or search
