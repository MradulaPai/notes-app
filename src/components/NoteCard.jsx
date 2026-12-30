function formatDate(timestamp) {
  if (!timestamp) return "Just now";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(timestamp));
}

export default function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
  return (
    <article className={`note-card ${note.pinned ? "is-pinned" : ""}`}>
      <div className="note-card-top">
        <span className="note-date">{formatDate(note.updatedAt ?? note.createdAt)}</span>
        <button
          className={`pin-button ${note.pinned ? "active" : ""}`}
          type="button"
          onClick={() => onTogglePin(note.id)}
          aria-label={note.pinned ? "Unpin note" : "Pin note"}
          title={note.pinned ? "Unpin note" : "Pin note"}
        >
          {note.pinned ? "📌" : "⌖"}
        </button>
      </div>

      <h3>{note.title}</h3>
      <p className="note-content">{note.content}</p>

      <div className="card-actions">
        <button type="button" onClick={() => onEdit(note)}>
          <span aria-hidden="true">✎</span> Edit
        </button>
        <button className="delete-action" type="button" onClick={() => onDelete(note.id)}>
          <span aria-hidden="true">⌫</span> Delete
        </button>
      </div>
    </article>
  );
}
