import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import './Navbar.css';

const Navbar = () => {
  const { getTotalCartItems, wishlist, user, logout, setSearchQuery } = useContext(ShopContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchVal, setSearchVal]   = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef();

  const isLoggedIn = !!localStorage.getItem('auth-token');
  const cartCount  = getTotalCartItems();
  const wishCount  = wishlist.length;

  const activeCategory = location.pathname.replace('/', '') || 'home';

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      setSearchQuery(searchVal.trim());
      navigate(`/mens?q=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  return (
    <header className="navbar">
      {/* ── TOP ROW ── */}
      <div className="navbar-top">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#FF3F6C"/>
            <path d="M8 20V10l6-4 6 4v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11 20v-5h6v5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="nav-logo-text">SHOPPER</span>
        </Link>

        {/* Search */}
        <form className="nav-search" onSubmit={handleSearch}>
          <svg className="nav-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            ref={searchRef}
            type="text"
            className="nav-search-input"
            placeholder="Search for products, brands and more"
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
          />
          {searchVal && (
            <button type="button" className="nav-search-clear" onClick={() => { setSearchVal(''); setSearchQuery(''); }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          )}
        </form>

        {/* Right Actions */}
        <nav className="nav-actions">
          {/* Profile */}
          {isLoggedIn ? (
            <div className="nav-action-group">
              <button className="nav-action-btn has-dropdown">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <span className="nav-action-label">{user?.name?.split(' ')[0] || 'Profile'}</span>
                <div className="nav-dropdown-menu">
                  <div className="nav-dropdown-header">Hello, {user?.name?.split(' ')[0] || 'User'}!</div>
                  <Link to="/wishlist" className="nav-dropdown-item">My Wishlist</Link>
                  <button className="nav-dropdown-item danger" onClick={logout}>Logout</button>
                </div>
              </button>
            </div>
          ) : (
            <Link to="/login" className="nav-action-btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              <span className="nav-action-label">Login</span>
            </Link>
          )}

          {/* Wishlist */}
          <Link to="/wishlist" className="nav-action-btn">
            <span className="nav-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
              {wishCount > 0 && <span className="nav-badge">{wishCount}</span>}
            </span>
            <span className="nav-action-label">Wishlist</span>
          </Link>

          {/* Cart / Bag */}
          <Link to="/cart" className="nav-action-btn">
            <span className="nav-icon-wrap">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && <span className="nav-badge cart-badge">{cartCount}</span>}
            </span>
            <span className="nav-action-label">Bag</span>
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button className="nav-hamburger" onClick={() => setMobileOpen(p => !p)} aria-label="Menu">
          <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* ── CATEGORY NAV ── */}
      <nav className="navbar-categories">
        <ul className="navbar-cat-list">
          {[
            { path: '/',        label: 'Home',   key: 'home'   },
            { path: '/mens',    label: 'Men',    key: 'mens'   },
            { path: '/womens',  label: 'Women',  key: 'womens' },
            { path: '/kids',    label: 'Kids',   key: 'kids'   },
          ].map(({ path, label, key }) => (
            <li key={key} className={location.pathname === path ? 'active' : ''}>
              <Link to={path}>{label}</Link>
            </li>
          ))}
          <li className="sale-link"><Link to="/womens">SALE 🔥</Link></li>
        </ul>
      </nav>

      {/* ── MOBILE MENU ── */}
      {mobileOpen && (
        <div className="nav-mobile-menu">
          <form className="mobile-search" onSubmit={handleSearch}>
            <input type="text" placeholder="Search products..." value={searchVal} onChange={e => setSearchVal(e.target.value)} />
            <button type="submit">Search</button>
          </form>
          {[['/', 'Home'], ['/mens', 'Men'], ['/womens', 'Women'], ['/kids', 'Kids'], ['/cart', `Bag (${cartCount})`], ['/wishlist', `Wishlist (${wishCount})`]].map(([p, l]) => (
            <Link key={p} to={p} onClick={() => setMobileOpen(false)}>{l}</Link>
          ))}
          {isLoggedIn
            ? <button className="mobile-logout" onClick={logout}>Logout</button>
            : <Link to="/login" onClick={() => setMobileOpen(false)} className="mobile-login-btn">Login / Sign Up</Link>
          }
        </div>
      )}
    </header>
  );
};

export default Navbar;
