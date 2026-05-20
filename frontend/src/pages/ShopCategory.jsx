import React, { useContext, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard/ProductCard';
import './ShopCategory.css';

const SORT_OPTIONS = [
  { value: 'default',    label: 'Recommended' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Better Rating' },
  { value: 'discount',   label: 'Better Discount' },
];

const ShopCategory = ({ category }) => {
  const { allProducts, loading } = useContext(ShopContext);
  const [searchParams]           = useSearchParams();
  const [sort, setSort]          = useState('default');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [filterOpen, setFilterOpen] = useState(false);

  const q = searchParams.get('q') || '';

  let items = allProducts.filter(p => p.category === category);

  if (q) items = items.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));

  items = items.filter(p => p.new_price >= priceRange[0] && p.new_price <= priceRange[1]);

  if (sort === 'price_asc')  items = [...items].sort((a,b) => a.new_price - b.new_price);
  if (sort === 'price_desc') items = [...items].sort((a,b) => b.new_price - a.new_price);
  if (sort === 'rating')     items = [...items].sort((a,b) => (b.rating||0) - (a.rating||0));
  if (sort === 'discount')   items = [...items].sort((a,b) => ((b.old_price-b.new_price)/b.old_price) - ((a.old_price-a.new_price)/a.old_price));

  const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <main className="shop-category-page">
      {/* Breadcrumb */}
      <div className="sc-breadcrumb">
        <span>Home</span> / <span className="bc-active">{categoryLabel}</span>
        {q && <> / <span className="bc-active">"{q}"</span></>}
      </div>

      <div className="sc-layout">
        {/* ── SIDEBAR FILTERS ── */}
        <aside className={`sc-sidebar ${filterOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <h3>Filters</h3>
            <button className="sidebar-clear" onClick={() => { setSort('default'); setPriceRange([0, 10000]); }}>Clear All</button>
          </div>

          <div className="filter-group">
            <h4>Price Range</h4>
            <div className="price-range-labels">
              <span>₹{priceRange[0].toLocaleString()}</span>
              <span>₹{priceRange[1].toLocaleString()}</span>
            </div>
            <input type="range" min="0" max="10000" step="100"
              value={priceRange[1]}
              onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="price-slider"
            />
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            <label className="filter-check active">
              <input type="checkbox" checked readOnly /> {categoryLabel}
            </label>
          </div>

          <div className="filter-group">
            <h4>Rating</h4>
            {[4, 3, 2].map(r => (
              <label key={r} className="filter-check">
                <input type="checkbox" />
                {'★'.repeat(r)}{'☆'.repeat(5-r)} & above
              </label>
            ))}
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <div className="sc-main">
          {/* Sort bar */}
          <div className="sc-sort-bar">
            <div className="sc-count">
              <strong>{items.length}</strong> items found{q ? ` for "${q}"` : ` in ${categoryLabel}`}
            </div>
            <button className="filter-toggle-btn" onClick={() => setFilterOpen(p => !p)}>
              ⚙️ Filters
            </button>
            <div className="sort-group">
              <span className="sort-label">Sort by:</span>
              <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="sc-grid">
              {Array(8).fill(0).map((_, i) => <div key={i} className="skeleton product-skeleton" />)}
            </div>
          ) : items.length === 0 ? (
            <div className="sc-empty">
              <span>🔍</span>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query</p>
            </div>
          ) : (
            <div className="sc-grid">
              {items.map(item => (
                <ProductCard
                  key={item.id} id={item.id} name={item.name}
                  image={item.image} new_price={item.new_price}
                  old_price={item.old_price} category={item.category}
                  rating={item.rating} reviews={item.reviews}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ShopCategory;
