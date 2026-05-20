import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Dashboard.css'

const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4001';

const StatCard = ({ label, value, icon, color, sub }) => (
  <div className="stat-card" style={{ '--accent': color }}>
    <div className="stat-card-icon">{icon}</div>
    <div className="stat-card-info">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
      {sub && <p className="stat-sub">{sub}</p>}
    </div>
  </div>
)

const Dashboard = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    fetch(`${API}/allproducts`)
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const women = products.filter(p => p.category === 'women').length
  const men   = products.filter(p => p.category === 'men').length
  const kids  = products.filter(p => p.category === 'kids').length

  const recent = [...products].reverse().slice(0, 5)

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your store.</p>
        </div>
        <Link to="/addproduct" className="btn btn-primary">+ Add Product</Link>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard label="Total Products" value={loading ? '...' : products.length} icon="📦" color="#FF3F6C" sub="All categories" />
        <StatCard label="Women's"        value={loading ? '...' : women}           icon="👗" color="#8B5CF6" sub={`${products.length ? Math.round(women/products.length*100) : 0}% of catalog`} />
        <StatCard label="Men's"          value={loading ? '...' : men}             icon="👔" color="#3B82F6" sub={`${products.length ? Math.round(men/products.length*100) : 0}% of catalog`} />
        <StatCard label="Kids'"          value={loading ? '...' : kids}            icon="🎒" color="#10B981" sub={`${products.length ? Math.round(kids/products.length*100) : 0}% of catalog`} />
      </div>

      {/* Category Distribution */}
      <div className="dashboard-grid">
        <div className="admin-card">
          <h3 className="card-title">Category Breakdown</h3>
          {loading ? (
            <div className="skeleton" style={{height: 120}} />
          ) : products.length === 0 ? (
            <p className="empty-hint">No products yet. <Link to="/addproduct">Add your first product →</Link></p>
          ) : (
            <div className="cat-bars">
              {[
                { label: 'Women', count: women, color: '#FF3F6C' },
                { label: 'Men',   count: men,   color: '#3B82F6' },
                { label: 'Kids',  count: kids,  color: '#10B981' },
              ].map(c => (
                <div key={c.label} className="cat-bar-row">
                  <div className="cat-bar-header">
                    <span className="cat-bar-label">{c.label}</span>
                    <span className="cat-bar-count">{c.count} items</span>
                  </div>
                  <div className="cat-bar-track">
                    <div
                      className="cat-bar-fill"
                      style={{ width: `${products.length ? (c.count/products.length)*100 : 0}%`, background: c.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Products */}
        <div className="admin-card">
          <div className="card-title-row">
            <h3 className="card-title">Recent Products</h3>
            <Link to="/listproduct" className="card-link">View all →</Link>
          </div>
          {loading ? (
            Array(4).fill(0).map((_,i) => <div key={i} className="skeleton" style={{height:44,marginBottom:8}} />)
          ) : recent.length === 0 ? (
            <p className="empty-hint">No products added yet.</p>
          ) : (
            <div className="recent-list">
              {recent.map(p => (
                <div key={p.id} className="recent-item">
                  <img src={p.image} alt={p.name} onError={e=>e.target.style.display='none'} className="recent-img" />
                  <div className="recent-info">
                    <p className="recent-name">{p.name}</p>
                    <p className="recent-cat">{p.category}</p>
                  </div>
                  <div className="recent-price">₹{p.new_price.toLocaleString('en-IN')}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div className="admin-card quick-actions">
        <h3 className="card-title">Quick Actions</h3>
        <div className="qa-grid">
          <Link to="/addproduct" className="qa-item">
            <span>➕</span><span>Add New Product</span>
          </Link>
          <Link to="/listproduct" className="qa-item">
            <span>📋</span><span>Manage Products</span>
          </Link>
          <a href="http://localhost:3000" target="_blank" rel="noreferrer" className="qa-item">
            <span>🛍️</span><span>View Storefront</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
