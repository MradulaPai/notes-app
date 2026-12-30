import NoteCard from "./NoteCard";

export default function NotesList({
  notes,
  search,
  onEdit,
  onDelete,
  onTogglePin,
  onClearSearch
}) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">{search ? "⌕" : "✎"}</div>
        <h3>{search ? "No matching notes" : "Your space is waiting"}</h3>
        <p>
          {search
            ? "Try another search word or clear your search."
            : "Add your first note above. Your ideas will show up here."}
        </p>
        {search && (
          <button className="button button-secondary" type="button" onClick={onClearSearch}>
            Clear search
          </button>
        )}
      </div>
    );
  }

  const pinnedNotes = notes.filter((note) => note.pinned);
  const regularNotes = notes.filter((note) => !note.pinned);

  return (
    <div className="notes-groups">
      {pinnedNotes.length > 0 && (
        <section className="notes-group">
          <h3 className="group-label">📌 Pinned</h3>
          <div className="notes-grid">
            {pinnedNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={onEdit}
                onDelete={onDelete}
                onTogglePin={onTogglePin}
              />
            ))}
          </div>
        </section>
      )}

      {regularNotes.length > 0 && (
        <section className="notes-group">
          {pinnedNotes.length > 0 && <h3 className="group-label">Other notes</h3>}
          <div className="notes-grid">
            {regularNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={onEdit}
                onDelete={onDelete}
                onTogglePin={onTogglePin}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
