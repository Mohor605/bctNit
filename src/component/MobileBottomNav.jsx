// components/MobileBottomNav.jsx
import { NAV_ITEMS, SCREENS } from "../data/data";

export default function MobileBottomNav({ screen, setScreen, cartCount }) {
  return (
    <nav className="mobile-bottom-nav mobile-only">
      {NAV_ITEMS.filter(n => n.label !== "Products").map(({ icon, label, s }) => (
        <button
          key={label}
          className={`mobile-nav-btn ${screen === s ? "active" : "inactive"}`}
          onClick={() => setScreen(s)}
        >
          <span className="mobile-nav-icon">{icon}</span>
          <span className="mobile-nav-label">{label}</span>
          {s === SCREENS.CART && cartCount > 0 && (
            <span className="cart-dot">{cartCount}</span>
          )}
        </button>
      ))}
    </nav>
  );
}