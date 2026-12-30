# My Notes — React Notes App

A beginner-friendly notes app built with React and Vite.

## Features

- Create notes with a title and content
- Edit and delete notes
- Search by title or content
- Pin/unpin notes (pinned notes appear first)
- Save notes in browser Local Storage
- Responsive layout for desktop and mobile
- Empty-state and note count

## Requirements

- Node.js (LTS recommended)
- npm

## Run locally

1. Extract the ZIP file.
2. Open the `notes-app` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Create a production build

```bash
npm run build
npm run preview
```

## Project structure

```text
notes-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── NoteCard.jsx
│   │   ├── NoteForm.jsx
│   │   └── NotesList.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Local Storage note

Notes are stored in the current browser using the key `my-notes-app`. They remain after refreshing the page, but they do not automatically sync to another browser or device. Clearing browser site data can remove them.

# notes-app
