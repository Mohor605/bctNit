// components/HomeScreen.jsx
import { products, categories, STATS } from "../data/data";

export default function HomeScreen({ isMobile, search, activeCategory, setActiveCategory, addToCart }) {
  const sz = isMobile ? "mobile" : "desktop";

  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`screen-scroll ${sz}`}>

      {/* ── Stats (Desktop Only) ── */}
      {!isMobile && (
        <div className="stats-grid animate-up">
          {STATS.map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-inner">
                <div>
                  <p className="stat-label">{s.label}</p>
                  <p className="stat-value">{s.value}</p>
                </div>
                <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Banner ── */}
      <div className={`banner ${sz} animate-up`}>
        <div className="banner-circle-1" />
        <div className="banner-circle-2" />
        <div className="banner-content">
          <p className="banner-tag">🎁 Limited Time Offer</p>
          <h2 className={`banner-title ${sz}`}>Save extra on<br />every order!</h2>
          <p className="banner-code">Use code <strong>MEDIC20</strong> for 20% off</p>
          <button className="banner-btn">Shop Now →</button>
        </div>
        <span className={`banner-emoji ${sz}`}>💊</span>
      </div>

      {/* ── Category Chips (Mobile) ── */}
      {isMobile && (
        <div style={{ marginBottom: 18 }}>
          <h3 className="section-title mobile" style={{ marginBottom: 12 }}>Top Categories</h3>
          <div className="cat-chips-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-chip ${activeCategory === cat ? "active" : "inactive"}`}
                onClick={() => setActiveCategory(cat)}
              >{cat}</button>
            ))}
          </div>
        </div>
      )}

      {/* ── Deals of the Day ── */}
      <div style={{ marginBottom: 24 }}>
        <div className="section-header">
          <h3 className={`section-title ${sz}`}>🔥 Deals of the Day</h3>
          <span className="section-link">See all</span>
        </div>
        <div className="deals-scroll">
          {products.slice(0, isMobile ? 4 : 6).map((p, i) => (
            <div
              key={p.id}
              className={`deal-card ${sz} animate-up`}
              style={{ animationDelay: `${i * 0.06}s` }}
              onClick={() => addToCart(p)}
            >
              <div className="deal-img">{p.img}</div>
              <p className="deal-name">{p.name}</p>
              <div className="deal-rating">
                <span style={{ color: "#f59e0b", fontSize: 11 }}>★</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#475569" }}>{p.rating}</span>
              </div>
              <div className="deal-price-row">
                <div>
                  <span className="price-main mobile">₹{p.price}</span>
                  <span className="price-mrp">₹{p.mrp}</span>
                </div>
                {p.badge && <span className={`badge badge-${p.badge}`}>{p.badge}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── All Products ── */}
      <div>
        <div className="section-header">
          <h3 className={`section-title ${sz}`}>
            All Products{" "}
            <span style={{ color: "#94a3b8", fontWeight: 500, fontSize: 14 }}>({filtered.length})</span>
          </h3>
          {/* Category filter chips — Desktop */}
          {!isMobile && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`cat-chip sm ${activeCategory === cat ? "active" : "inactive"}`}
                  onClick={() => setActiveCategory(cat)}
                >{cat}</button>
              ))}
            </div>
          )}
        </div>

        <div className={`products-grid ${sz}`}>
          {filtered.map((p, i) => (
            <div key={p.id} className="product-card animate-up" style={{ animationDelay: `${i * 0.04}s` }}>
              <div className="product-img-wrap">
                <div className={`product-img ${sz}`}>{p.img}</div>
                {p.badge && (
                  <span className={`badge badge-${p.badge} product-badge-pos`}>{p.badge}</span>
                )}
              </div>
              <p className={`product-name ${sz}`}>{p.name}</p>
              {!isMobile && <p className="product-desc">{p.desc}</p>}
              <div className="product-rating">
                <span style={{ color: "#f59e0b", fontSize: 11 }}>★</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#475569" }}>{p.rating}</span>
                <span style={{ fontSize: 10, color: "#cbd5e1" }}>({p.reviews})</span>
              </div>
              <div className="product-price-row">
                <div>
                  <span className={`price-main ${sz}`}>₹{p.price}</span>
                  <span className="price-mrp">₹{p.mrp}</span>
                </div>
                <button className={`add-btn ${sz}`} onClick={() => addToCart(p)}>+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}