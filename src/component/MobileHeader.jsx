// components/MobileHeader.jsx
import { SCREENS } from "../data/data";

export default function MobileHeader({ search, setSearch, setScreen, setSidebarOpen, cartCount }) {
  return (
    <header className="mobile-header mobile-only">
      <div className="mobile-header-circle" />
      <div className="mobile-header-row">
        <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
        <div className="mobile-logo-wrap">
          <div className="mobile-logo-icon">➕</div>
          <span className="mobile-logo-text">Nilkanth Medical</span>
        </div>
        <button className="mobile-cart-btn" onClick={() => setScreen(SCREENS.CART)}>
          🛒
          {cartCount > 0 && <span className="cart-dot">{cartCount}</span>}
        </button>
      </div>
      <div className="mobile-search-wrap">
        <span className="mobile-search-icon">🔍</span>
        <input
          className="mobile-search-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search medicines, vitamins..."
        />
      </div>
    </header>
  );
}