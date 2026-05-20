import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail]       = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) { setSubmitted(true); setEmail(''); }
  };

  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <div className="newsletter-icon">📧</div>
        <h2>Get Exclusive Offers</h2>
        <p>Subscribe to our newsletter and never miss out on deals, new arrivals and style tips.</p>
        {submitted ? (
          <div className="newsletter-success">
            <span>🎉</span> Thank you! You're now subscribed.
          </div>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address" required
            />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        )}
        <p className="newsletter-note">No spam, unsubscribe anytime. 🔒</p>
      </div>
    </section>
  );
};

export default Newsletter;
