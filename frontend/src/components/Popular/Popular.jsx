import React, { useEffect, useState } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './Popular.css';

const Popular = () => {
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('women');

  const tabs = ['women', 'men', 'kids'];

  useEffect(() => {
    setLoading(true);
    const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4001';
    fetch(`${API}/popularin${activeTab}`)
      .then(r => r.json())
      .then(data => { setItems(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [activeTab]);

  return (
    <section className="popular">
      <div className="popular-inner">
        <div className="section-heading">
          <h2>Trending Now</h2>
          <p>Most loved picks this season</p>
          <span className="accent-line" />
        </div>
        <div className="popular-tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`popular-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <div className="popular-grid">
          {loading
            ? Array(4).fill(0).map((_, i) => <div key={i} className="skeleton product-skeleton" />)
            : items.map(item => (
                <ProductCard
                  key={item.id} id={item.id} name={item.name}
                  image={item.image} new_price={item.new_price}
                  old_price={item.old_price} category={item.category}
                  rating={item.rating} reviews={item.reviews}
                />
              ))
          }
        </div>
      </div>
    </section>
  );
};

export default Popular;
