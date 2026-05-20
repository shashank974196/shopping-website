import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginSignup.css';

const LoginSignup = () => {
  const [mode, setMode]     = useState('login'); // 'login' | 'signup'
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/login' : '/signup';
      const body = mode === 'login'
        ? { email: formData.email, password: formData.password }
        : formData;
      const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4001';
      const res = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('auth-token', data.token);
        navigate('/');
        window.location.reload();
      } else {
        setError(data.errors || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-logo">
            <svg width="40" height="40" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="6" fill="#FF3F6C"/>
              <path d="M8 20V10l6-4 6 4v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11 20v-5h6v5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>SHOPPER</span>
          </div>
          <h1>India's Fashion<br/><span>Destination</span></h1>
          <p>Login to access your wishlist, track orders, and get personalized recommendations.</p>
          <div className="auth-benefits">
            {['Exclusive deals & offers', 'Track your orders', 'Save to wishlist', 'Easy returns'].map(b => (
              <div key={b} className="auth-benefit"><span>✓</span>{b}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-box">
          <h2>{mode === 'login' ? 'Login' : 'Create Account'}</h2>
          <p className="auth-tagline">
            {mode === 'login' ? "Welcome back! Don't have an account?" : 'Already have an account?'}
            {' '}
            <button className="auth-switch" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>

          {error && <div className="auth-error">⚠️ {error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            {mode === 'signup' && (
              <div className="form-field">
                <label>Full Name</label>
                <input name="username" type="text" placeholder="Enter your name"
                  value={formData.username} onChange={handleChange} required />
              </div>
            )}
            <div className="form-field">
              <label>Email Address</label>
              <input name="email" type="email" placeholder="Enter your email"
                value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label>Password</label>
              <input name="password" type="password" placeholder="Enter your password"
                value={formData.password} onChange={handleChange} required minLength={6} />
            </div>

            {mode === 'signup' && (
              <div className="auth-agree">
                <input type="checkbox" id="agree" required />
                <label htmlFor="agree">I agree to the <a href="#">Terms of Use</a> & <a href="#">Privacy Policy</a></label>
              </div>
            )}

            <button type="submit" className="auth-submit btn-primary" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          {mode === 'login' && (
            <button className="auth-forgot">Forgot Password?</button>
          )}
        </div>
      </div>
    </main>
  );
};

export default LoginSignup;
