// components/ProfileScreen.jsx
import { PROFILE_ACCOUNT, PROFILE_SUPPORT } from "../data/data";

export default function ProfileScreen({ isMobile }) {
  const sz = isMobile ? "mobile" : "desktop";

  return (
    <div className={`screen-scroll ${sz}`}>
      {isMobile && <h2 className="back-title" style={{ marginBottom: 20 }}>👤 My Profile</h2>}

      <div className={`profile-grid ${sz}`}>
        {/* ── Left: Profile Card ── */}
        <div>
          <div className="card profile-card">
            <div className="profile-avatar">👤</div>
            <p className="profile-name">Rahul Kanjariya</p>
            <p className="profile-phone">+91 9265614292</p>
            <p className="profile-verified">✓ Verified Account</p>
            <div className="profile-stats">
              <div className="profile-stat" style={{ background: "#f0f4ff" }}>
                <p className="profile-stat-val" style={{ color: "#1d4ed8" }}>12</p>
                <p className="profile-stat-lbl">Orders</p>
              </div>
              <div className="profile-stat" style={{ background: "#f0fdf4" }}>
                <p className="profile-stat-val" style={{ color: "#10b981" }}>₹2.4k</p>
                <p className="profile-stat-lbl">Saved</p>
              </div>
            </div>
          </div>
          <button className="btn-blue btn-red">🚪 Logout</button>
        </div>

        {/* ── Right: Menu Sections ── */}
        <div>
          {/* Account Settings */}
          <div className="card profile-menu-section">
            <p className="profile-menu-label">Account Settings</p>
            {PROFILE_ACCOUNT.map(([icon, label, sub]) => (
              <div key={label} className="profile-menu-item">
                <span className="profile-menu-icon">{icon}</span>
                <div className="profile-menu-text">
                  <p className="profile-menu-title">{label}</p>
                  <p className="profile-menu-sub">{sub}</p>
                </div>
                <span className="profile-menu-arrow">›</span>
              </div>
            ))}
          </div>

          {/* Support */}
          <div className="card profile-menu-section">
            <p className="profile-menu-label">Support</p>
            {PROFILE_SUPPORT.map(([icon, label, sub]) => (
              <div key={label} className="profile-menu-item">
                <span className="profile-menu-icon">{icon}</span>
                <div className="profile-menu-text">
                  <p className="profile-menu-title">{label}</p>
                  <p className="profile-menu-sub">{sub}</p>
                </div>
                <span className="profile-menu-arrow">›</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}