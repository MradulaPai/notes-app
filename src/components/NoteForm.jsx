import { useEffect, useState } from "react";

export default function NoteForm({ onSave, editingNote, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [editingNote]);

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) return;

    onSave({ title: cleanTitle, content: cleanContent });
    setTitle("");
    setContent("");
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingNote ? "MAKE A CHANGE" : "QUICK CAPTURE"}</p>
          <h2>{editingNote ? "Edit your note" : "Create a new note"}</h2>
        </div>
        <span className="form-pencil" aria-hidden="true">✎</span>
      </div>

      <input
        className="title-input"
        type="text"
        placeholder="Give your note a title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={80}
        aria-label="Note title"
        required
      />

      <textarea
        placeholder="What's on your mind?"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={4}
        aria-label="Note content"
        required
      />

      <div className="form-bottom">
        <span className="helper-text">A little thought can go a long way.</span>
        <div className="form-buttons">
          {editingNote && (
            <button className="button button-secondary" type="button" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
          <button className="button button-primary" type="submit">
            {editingNote ? "Save changes" : "＋ Add note"}
          </button>
        </div>
      </div>
    </form>
  );
}
