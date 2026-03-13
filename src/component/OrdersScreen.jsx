// components/OrdersScreen.jsx
import { ORDERS_DATA } from "../data/data";

export default function OrdersScreen({ isMobile }) {
  const sz = isMobile ? "mobile" : "desktop";

  return (
    <div className={`screen-scroll ${sz}`}>
      {isMobile && <h2 className="back-title" style={{ marginBottom: 20 }}>📋 My Orders</h2>}

      {ORDERS_DATA.map((o, i) => (
        <div key={o.id} className="card order-card animate-up" style={{ animationDelay: `${i * 0.1}s` }}>
          <div className="order-header">
            <div>
              <p className="order-id">#{o.id}</p>
              <p className="order-date">{o.date}</p>
            </div>
            <span className="order-status" style={{ background: o.bg, color: o.color }}>
              {o.status}
            </span>
          </div>
          <p className="order-items">{o.items}</p>
          <div className="order-footer">
            <span className="order-total">₹{o.total}</span>
            <button className="order-view-btn">View Details</button>
          </div>
        </div>
      ))}
    </div>
  );
}