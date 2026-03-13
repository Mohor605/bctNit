// components/DesktopHeader.jsx
import { SCREENS } from "../data/data";

export default function DesktopHeader({ screen, setScreen, cartCount }) {
  const titles = {
    [SCREENS.HOME]:     "🏠 Dashboard",
    [SCREENS.CART]:     "🛒 My Cart",
    [SCREENS.CHECKOUT]: "📦 Checkout",
    [SCREENS.PROFILE]:  "👤 My Profile",
    [SCREENS.ORDERS]:   "📋 My Orders",
  };

  return (
    <header className="desktop-header desktop-only">
      <h2 className="desktop-header-title">{titles[screen]}</h2>
      <div className="desktop-header-right">
        <span className="header-location-pill">📍 Mumbai, India</span>
        <button className="header-cart-btn" onClick={() => setScreen(SCREENS.CART)}>
          🛒
          {cartCount > 0 && <span className="cart-dot">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}