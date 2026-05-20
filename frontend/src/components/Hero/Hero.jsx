import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import './Hero.css';

const categories = [
  { label: 'Women',     path: '/womens',  emoji: '👗', bg: '#FFF0F4',  color: '#FF3F6C' },
  { label: 'Men',       path: '/mens',    emoji: '👔', bg: '#EEF2FF',  color: '#4F46E5' },
  { label: 'Kids',      path: '/kids',    emoji: '🎒', bg: '#ECFDF5',  color: '#059669' },
];

const Hero = () => {
  const navigate = useNavigate();
  const { allProducts } = useContext(ShopContext);

  const totalProducts = allProducts.length;
  const totalBrands   = 50;

  return (
    <section className="hero">
      {/* ── MAIN BANNER ── */}
      <div className="hero-banner">
        <div className="hero-content">
          <span className="hero-eyebrow">🔥 Season Sale — Up to 80% Off</span>
          <h1 className="hero-title">
            India's Fashion<br />
            <span className="hero-title-accent">Destination</span>
          </h1>
          <p className="hero-subtitle">
            Discover {totalProducts}+ styles across Men, Women & Kids.<br />
            Free delivery on first order!
          </p>
          <div className="hero-actions">
            <button className="btn-primary hero-cta" onClick={() => navigate('/womens')}>
              Shop Women
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button className="btn-outline hero-cta" onClick={() => navigate('/mens')}>
              Shop Men
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">{totalProducts}+</span><span className="stat-label">Products</span></div>
            <div className="stat-divider"/>
            <div className="stat"><span className="stat-num">{totalBrands}+</span><span className="stat-label">Brands</span></div>
            <div className="stat-divider"/>
            <div className="stat"><span className="stat-num">Free</span><span className="stat-label">Returns</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-inner">
            <div className="hero-card hero-card-1">
              <span>👗</span>
              <p>Women's</p>
              <small>New Arrivals</small>
            </div>
            <div className="hero-card hero-card-2">
              <span>👔</span>
              <p>Men's</p>
              <small>Trending Now</small>
            </div>
            <div className="hero-card hero-card-3">
              <span>🎒</span>
              <p>Kids'</p>
              <small>Fun Styles</small>
            </div>
            <div className="hero-badge-sale">SALE</div>
            <div className="hero-badge-off">80% OFF</div>
          </div>
        </div>
      </div>

      {/* ── CATEGORY PILLS ── */}
      <div className="hero-categories">
        {categories.map(cat => (
          <button
            key={cat.label}
            className="cat-pill"
            style={{ '--cat-bg': cat.bg, '--cat-color': cat.color }}
            onClick={() => navigate(cat.path)}
          >
            <span className="cat-emoji">{cat.emoji}</span>
            <span className="cat-label">{cat.label}</span>
          </button>
        ))}
        <div className="cat-sale-pill" onClick={() => navigate('/womens')}>
          <span>🏷️</span>
          <span>Sale</span>
        </div>
      </div>

      {/* ── OFFER STRIP ── */}
      <div className="hero-strip">
        <div className="strip-item">✈️ Free Delivery on orders ₹499+</div>
        <div className="strip-sep">|</div>
        <div className="strip-item">🔄 Easy 30-day Returns</div>
        <div className="strip-sep">|</div>
        <div className="strip-item">💳 10% Cashback on first order</div>
        <div className="strip-sep">|</div>
        <div className="strip-item">🔒 100% Secure Payments</div>
      </div>
    </section>
  );
};

export default Hero;
