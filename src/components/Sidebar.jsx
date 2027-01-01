const LINKS = [
  ["dashboard", "Dashboard"],
  ["schedule", "Study Schedule"],
  ["time", "Time Tracker"],
  ["todo", "To Do"],
  ["leave", "Leave Tracker"],
  ["Contact", "Contact"],
];

/**
 * Sidebar navigation component providing access to views and logout.
 * @param {Object} props - Component properties.
 * @param {Function} props.setView - Callback function to change current active view.
 * @param {string} props.currentView - Currently selected view name.
 * @param {Function} props.logout - Callback function to log out user.
 * @returns {JSX.Element} The rendered Sidebar component.
 */
function Sidebar({ setView, currentView, logout }) {
  return (
    <aside className="sidebar">
      <h2>🎓 Desk Buddy</h2>

      <nav aria-label="Main">
        {LINKS.map(([view, label]) => (
          <button
            key={view}
            type="button"
            className={currentView === view ? "active" : ""}
            aria-current={currentView === view ? "page" : undefined}
            onClick={() => setView(view)}
          >
            {label}
          </button>
        ))}
      </nav>

      <button type="button" className="logout" onClick={logout}>
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;

  