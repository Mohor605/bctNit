// components/Sidebar.jsx
import { NAV_ITEMS, categories, SCREENS } from "../data/data";

export default function Sidebar({ screen, setScreen, search, setSearch, activeCategory, setActiveCategory, cartCount }) {
  return (
    <aside className="sidebar desktop-only">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">➕</div>
        <div>
          <p className="sidebar-logo-title">Nilkanth</p>
          <p className="sidebar-logo-sub">Medical Store</p>
        </div>
      </div>

      {/* Search */}
      <div className="sidebar-search-wrap">
        <span className="sidebar-search-icon">🔍</span>
        <input
          className="sidebar-search-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search medicines..."
        />
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <span className="sidebar-section-label">Navigation</span>
        {NAV_ITEMS.map(({ icon, label, s }) => (
          <button
            key={label}
            className={`nav-item ${screen === s && label !== "Products" ? "active" : ""}`}
            onClick={() => setScreen(s)}
          >
            <span style={{ fontSize: 18 }}>{icon}</span>
            <span>{label}</span>
            {s === SCREENS.CART && cartCount > 0 && (
              <span className="nav-badge">{cartCount}</span>
            )}
          </button>
        ))}

        <span className="sidebar-section-label mt">Categories</span>
        {categories.map(cat => (
          <button
            key={cat}
            className={`sidebar-cat-item ${activeCategory === cat ? "active" : "inactive"}`}
            onClick={() => { setActiveCategory(cat); setScreen(SCREENS.HOME); }}
          >
            <span className={`sidebar-cat-dot ${activeCategory === cat ? "active" : "inactive"}`} />
            {cat}
          </button>
        ))}
      </nav>

      {/* User Card */}
      <div className="sidebar-user-card">
        <div className="sidebar-user-avatar">👤</div>
        <div>
          <p className="sidebar-user-name">Rahul Kanjariya</p>
          <p className="sidebar-user-verified">✓ Verified</p>
        </div>
      </div>
    </aside>
  );
}