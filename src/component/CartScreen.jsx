// components/CartScreen.jsx
import { SCREENS } from "../data/data";

export default function CartScreen({ isMobile, cart, cartCount, total, discount, setScreen, updateQty, removeFromCart }) {
  const sz = isMobile ? "mobile" : "desktop";

  return (
    <div className={`screen-scroll ${sz}`}>
      {/* Mobile Back Row */}
      {isMobile && (
        <div className="mobile-back-row">
          <button className="back-btn" onClick={() => setScreen(SCREENS.HOME)}>←</button>
          <h2 className="back-title">My Cart</h2>
        </div>
      )}

      {cart.length === 0 ? (
        /* ── Empty State ── */
        <div className="empty-cart">
          <div className="empty-cart-emoji">🛒</div>
          <h3 className="empty-cart-title">Cart is empty</h3>
          <p className="empty-cart-sub">Add medicines to get started</p>
          <button className="btn-blue" style={{ width: "auto", margin: "0 auto" }} onClick={() => setScreen(SCREENS.HOME)}>
            Browse Products →
          </button>
        </div>
      ) : (
        <div className={`cart-grid ${sz}`}>
          {/* ── Cart Items ── */}
          <div>
            <p style={{ fontSize: 14, color: "#64748b", fontWeight: 600, marginBottom: 16 }}>
              {cartCount} items in cart
            </p>
            {cart.map(item => (
              <div key={item.id} className="card cart-item animate-up">
                <div className="cart-item-img">{item.img}</div>
                <div style={{ flex: 1 }}>
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-desc">{item.desc}</p>
                  <div className="cart-item-price-row">
                    <span className="price-main desktop">₹{item.price}</span>
                    <span className="price-mrp">₹{item.mrp}</span>
                    <span className="cart-save-pill">Save ₹{item.mrp - item.price}</span>
                  </div>
                </div>
                <div className="cart-qty-wrap">
                  <div className="qty-controls">
                    <button className="qty-btn minus" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="qty-value">{item.qty}</span>
                    <button className="qty-btn plus"  onClick={() => updateQty(item.id, +1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          {/* ── Order Summary ── */}
          <div>
            <div className={`card summary-card ${!isMobile ? "sticky" : ""}`}>
              <p className="summary-title">Order Summary</p>
              <div className="summary-row">
                <span className="summary-label">Subtotal</span>
                <span className="summary-value">₹{total}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Delivery</span>
                <span className="summary-value">FREE 🚚</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Discount (5%)</span>
                <span className="summary-value discount">-₹{discount}</span>
              </div>
              <div className="summary-divider">
                <span className="summary-total-label">Total</span>
                <span className="summary-total-value">₹{total - discount}</span>
              </div>
              <div className="summary-free-del">✓ Free delivery on orders above ₹100</div>
              <button className="btn-blue" onClick={() => setScreen(SCREENS.CHECKOUT)}>
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}