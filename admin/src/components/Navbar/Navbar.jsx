import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => (
  <header className="admin-navbar">
    <div className="admin-navbar-inner">
      <Link to="/" className="admin-nav-logo">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="6" fill="#FF3F6C"/>
          <path d="M8 20V10l6-4 6 4v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M11 20v-5h6v5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <div className="admin-nav-brand">
          <span className="brand-name">SHOPPER</span>
          <span className="brand-sub">Admin Panel</span>
        </div>
      </Link>

      <div className="admin-nav-right">
        <div className="nav-live-dot">
          <span className="live-dot"></span>
          <span>Live</span>
        </div>
        <Link to="http://localhost:3000" target="_blank" className="nav-view-store">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          View Store
        </Link>
        <div className="nav-admin-avatar">A</div>
      </div>
    </div>
  </header>
)

export default Navbar
