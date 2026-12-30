export default function Header({ search, onSearchChange }) {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="My Notes home">
        <span className="brand-icon">✎</span>
        <span>my<span className="brand-accent">notes</span></span>
      </a>

      <label className="search-box">
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          placeholder="Search your notes..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search notes"
        />
        {search && (
          <button
            className="clear-search"
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </label>
    </header>
  );
}
