import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";

const STORAGE_KEY = "my-notes-app";

function readSavedNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [notes, setNotes] = useState(readSavedNotes);
  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  function handleSave(noteDetails) {
    if (editingNote) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === editingNote.id
            ? { ...note, ...noteDetails, updatedAt: Date.now() }
            : note
        )
      );
      setEditingNote(null);
      return;
    }

    const newNote = {
      id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
      ...noteDetails,
      pinned: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    setNotes((currentNotes) => [newNote, ...currentNotes]);
  }

  function handleDelete(id) {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
    if (editingNote?.id === id) setEditingNote(null);
  }

  function handleTogglePin(id) {
    setNotes((currentNotes) =>
      currentNotes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  }

  const visibleNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...notes]
      .filter((note) => {
        if (!query) return true;
        return (
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned);
        return (b.updatedAt ?? b.createdAt) - (a.updatedAt ?? a.createdAt);
      });
  }, [notes, search]);

  return (
    <main className="app-shell">
      <Header search={search} onSearchChange={setSearch} />

      <section className="welcome-row">
        <div>
          <p className="eyebrow">YOUR PERSONAL SPACE</p>
          <h2>All your thoughts, in one place.</h2>
          <p className="subheading">Capture an idea before it slips away.</p>
        </div>
        <div className="note-count" aria-live="polite">
          <span>{notes.length}</span>
          <small>{notes.length === 1 ? "note saved" : "notes saved"}</small>
        </div>
      </section>

      <NoteForm
        onSave={handleSave}
        editingNote={editingNote}
        onCancelEdit={() => setEditingNote(null)}
      />

      <section className="collection-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h2>{search ? "Search results" : "Your notes"}</h2>
          </div>
          <span className="result-count">
            {visibleNotes.length} {visibleNotes.length === 1 ? "result" : "results"}
          </span>
        </div>

        <NotesList
          notes={visibleNotes}
          search={search}
          onEdit={setEditingNote}
          onDelete={handleDelete}
          onTogglePin={handleTogglePin}
          onClearSearch={() => setSearch("")}
        />
      </section>

      <footer className="app-footer">
        Your notes are saved in this browser on this device.
      </footer>
    </main>
  );
}
