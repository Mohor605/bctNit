// components/CheckoutScreen.jsx
import { SCREENS } from "../data/data";

const PAYMENT_OPTIONS = [
  ["cod",  "💵", "Cash on Delivery", "Pay when you receive"],
  ["upi",  "📱", "UPI Payment",       "PhonePe, GPay, Paytm"],
  ["card", "💳", "Card Payment",      "Visa, Mastercard, RuPay"],
];

export default function CheckoutScreen({
  isMobile, cart, total, discount,
  address, setAddress,
  paymentMethod, setPaymentMethod,
  setScreen, placeOrder,
}) {
  const sz = isMobile ? "mobile" : "desktop";

  return (
    <div className={`screen-scroll ${sz}`}>
      {/* Mobile Back Row */}
      {isMobile && (
        <div className="mobile-back-row">
          <button className="back-btn" onClick={() => setScreen(SCREENS.CART)}>←</button>
          <h2 className="back-title">Checkout</h2>
        </div>
      )}

      <div className={`checkout-grid ${sz}`}>
        {/* ── Left Column ── */}
        <div>
          {/* Delivery Address */}
          <div className="card checkout-section">
            <p className="checkout-title">📍 Delivery Address</p>
            <div className={`address-grid ${sz}`}>
              {Object.entries(address).map(([k, v]) => (
                <div key={k}>
                  <label className="form-label">{k}</label>
                  <input
                    className="form-input"
                    value={v}
                    onChange={e => setAddress(a => ({ ...a, [k]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="card checkout-section">
            <p className="checkout-title">💳 Payment Method</p>
            <div className={`payment-grid ${sz}`}>
              {PAYMENT_OPTIONS.map(([val, icon, label, sub]) => (
                <div
                  key={val}
                  className={`payment-option ${paymentMethod === val ? "active" : "inactive"}`}
                  onClick={() => setPaymentMethod(val)}
                >
                  <div className="payment-icon">{icon}</div>
                  <p className={`payment-label ${paymentMethod === val ? "active" : "inactive"}`}>{label}</p>
                  <p className="payment-sub">{sub}</p>
                  {paymentMethod === val && <p className="payment-selected">✓ Selected</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right Column: Summary ── */}
        <div>
          <div className={`card summary-card ${!isMobile ? "sticky" : ""}`}>
            <p className="summary-title">Order Summary</p>
            <div style={{ maxHeight: 180, overflowY: "auto", marginBottom: 16 }}>
              {cart.length > 0
                ? cart.map(i => (
                    <div key={i.id} className="summary-row">
                      <span className="summary-label">{i.name} × {i.qty}</span>
                      <span className="summary-value">₹{i.price * i.qty}</span>
                    </div>
                  ))
                : <p style={{ color: "#94a3b8", fontSize: 13 }}>No items in cart</p>
              }
            </div>
            <div className="summary-divider">
              <span className="summary-total-label">Total</span>
              <span className="summary-total-value">₹{total - discount}</span>
            </div>
            <button className="btn-blue" style={{ fontSize: 16 }} onClick={placeOrder}>
              {paymentMethod === "cod" ? "💵" : paymentMethod === "upi" ? "📱" : "💳"} Place Order
            </button>
            <p className="secure-note">🔒 Secured & Encrypted Payment</p>
          </div>
        </div>
      </div>
    </div>
  );
}