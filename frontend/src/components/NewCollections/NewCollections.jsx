import React, { useEffect, useState } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './NewCollections.css';

const NewCollections = () => {
  const [items, setItems]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4001';
    fetch(`${API}/newcollections`)
      .then(r => r.json())
      .then(data => { setItems(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section className="new-collections">
      <div className="new-collections-inner">
        <div className="section-heading">
          <h2>New Arrivals</h2>
          <p>Fresh styles just dropped — be the first to wear them</p>
          <span className="accent-line" />
        </div>
        <div className="new-collections-grid">
          {loading
            ? Array(8).fill(0).map((_, i) => <div key={i} className="skeleton product-skeleton" />)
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

export default NewCollections;
