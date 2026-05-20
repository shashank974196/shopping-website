import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Offers.css';

const Offers = () => {
  const navigate = useNavigate();
  return (
    <section className="offers">
      <div className="offers-inner">
        <div className="offer-card offer-big" onClick={() => navigate('/womens')}>
          <div className="offer-content">
            <span className="offer-eyebrow">LIMITED TIME</span>
            <h2>Women's Special</h2>
            <p>Up to <strong>70% off</strong> on ethnic wear, western & more</p>
            <button className="offer-btn">Shop Now →</button>
          </div>
          <div className="offer-emoji">👗</div>
        </div>
        <div className="offer-small-grid">
          <div className="offer-card offer-sm offer-men" onClick={() => navigate('/mens')}>
            <div className="offer-content">
              <span className="offer-eyebrow">NEW SEASON</span>
              <h3>Men's Edit</h3>
              <p>60% off on formals & casuals</p>
              <button className="offer-btn-sm">Shop →</button>
            </div>
            <div className="offer-emoji">👔</div>
          </div>
          <div className="offer-card offer-sm offer-kids" onClick={() => navigate('/kids')}>
            <div className="offer-content">
              <span className="offer-eyebrow">KIDS SPECIAL</span>
              <h3>Fun Styles</h3>
              <p>Flat 50% off on all kids wear</p>
              <button className="offer-btn-sm">Shop →</button>
            </div>
            <div className="offer-emoji">🎒</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;
