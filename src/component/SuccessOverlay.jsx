export default function SuccessOverlay() {
  const orderNum = `NMD${crypto.randomUUID().slice(0, 8)}`;

  return (
    <div className="success-overlay">
      <div className="success-modal">
        <div className="success-emoji">🎉</div>
        <h3 className="success-title">Order Placed!</h3>
        <p className="success-sub">Your medicines will be delivered within 24 hours.</p>
        <div className="success-order-box">
          <p className="success-order-id">Order #{orderNum}</p>
          <p className="success-order-track">Track on My Orders</p>
        </div>
      </div>
    </div>
  );
}