// components/MobileDrawer.jsx
import { NAV_ITEMS, SCREENS } from "../data/data";

export default function MobileDrawer({ screen, setScreen, setSidebarOpen, cartCount }) {
  const navigate = (s) => { setScreen(s); setSidebarOpen(false); };

  return (
    <>
      <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />
      <aside className="mobile-drawer">
        <div className="mobile-drawer-header">
          <div className="sidebar-logo" style={{ padding: 0 }}>
            <div className="sidebar-logo-icon">➕</div>
            <p className="sidebar-logo-title">Nilkanth Medical</p>
          </div>
          <button className="mobile-drawer-close" onClick={() => setSidebarOpen(false)}>✕</button>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ icon, label, s }) => (
            <button
              key={label}
              className={`nav-item ${screen === s ? "active" : ""}`}
              onClick={() => navigate(s)}
            >
              <span style={{ fontSize: 18 }}>{icon}</span>
              <span>{label}</span>
              {s === SCREENS.CART && cartCount > 0 && (
                <span className="nav-badge">{cartCount}</span>
              )}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}