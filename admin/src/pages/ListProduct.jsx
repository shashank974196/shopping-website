import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './ListProduct.css'

const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4001';

const ListProduct = () => {
  const [products, setProducts]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [search, setSearch]       = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [deleteId, setDeleteId]   = useState(null)
  const [deleting, setDeleting]   = useState(false)

  const fetchProducts = () => {
    setLoading(true)
    fetch(`${API}/allproducts`)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  useEffect(() => { fetchProducts() }, [])

  const handleDelete = async (id, name) => {
    setDeleting(true)
    await fetch(`${API}/removeproduct`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    setProducts(prev => prev.filter(p => p.id !== id))
    setDeleteId(null); setDeleting(false)
  }

  let filtered = products
  if (catFilter !== 'all') filtered = filtered.filter(p => p.category === catFilter)
  if (search.trim()) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="list-product-page">
      <div className="page-header">
        <div>
          <h1>All Products</h1>
          <p>{products.length} total products in your store</p>
        </div>
        <Link to="/addproduct" className="btn btn-primary">+ Add New</Link>
      </div>

      {/* Controls */}
      <div className="list-controls admin-card">
        <div className="list-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="cat-filters">
          {['all', 'women', 'men', 'kids'].map(c => (
            <button key={c} className={`cat-filter-btn ${catFilter === c ? 'active' : ''}`}
              onClick={() => setCatFilter(c)}>
              {c === 'all' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
              <span className="cat-count">
                {c === 'all' ? products.length : products.filter(p => p.category === c).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="admin-card table-card">
        {loading ? (
          <div className="table-loading">
            {Array(5).fill(0).map((_,i) => (
              <div key={i} className="skeleton table-skeleton-row" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="table-empty">
            <span>📦</span>
            <h3>No products found</h3>
            <p>Try a different search or category filter</p>
            <Link to="/addproduct" className="btn btn-primary">Add First Product</Link>
          </div>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Original Price</th>
                <th>Offer Price</th>
                <th>Discount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const disc = p.old_price > p.new_price
                  ? Math.round(((p.old_price - p.new_price) / p.old_price) * 100) : 0
                return (
                  <tr key={p.id} className="table-row">
                    <td className="col-product">
                      <img src={p.image} alt={p.name} className="table-img"
                        onError={e => e.target.style.display='none'} />
                      <div>
                        <p className="table-name">{p.name}</p>
                        <p className="table-id">ID: {p.id}</p>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-cat badge-${p.category}`}>
                        {p.category}
                      </span>
                    </td>
                    <td className="col-price">₹{p.old_price.toLocaleString('en-IN')}</td>
                    <td className="col-price offer">₹{p.new_price.toLocaleString('en-IN')}</td>
                    <td>
                      {disc > 0 ? (
                        <span className="badge badge-success">{disc}% off</span>
                      ) : (
                        <span className="badge badge-warning">No discount</span>
                      )}
                    </td>
                    <td>
                      <button className="delete-btn" onClick={() => setDeleteId(p.id)} title="Delete">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
                          <path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                        </svg>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Confirm Modal */}
      {deleteId !== null && (
        <div className="modal-overlay" onClick={() => !deleting && setDeleteId(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-icon">🗑️</div>
            <h3>Delete Product?</h3>
            <p>This action cannot be undone. The product will be permanently removed.</p>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setDeleteId(null)} disabled={deleting}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleDelete(deleteId)} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ListProduct
