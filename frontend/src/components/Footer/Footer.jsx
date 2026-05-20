import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-brand">
        <div className="footer-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#FF3F6C"/>
            <path d="M8 20V10l6-4 6 4v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11 20v-5h6v5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>SHOPPER</span>
        </div>
        <p>India's favourite fashion destination. Shop the latest trends in Men, Women & Kids fashion.</p>
        <div className="footer-socials">
          {['Instagram', 'Twitter', 'Facebook', 'YouTube'].map(s => (
            <a key={s} href="#" className="footer-social-btn" aria-label={s}>
              {s[0]}
            </a>
          ))}
        </div>
      </div>

      {[
        { title: 'Shop', links: ['Women', 'Men', 'Kids', 'New Arrivals', 'Sale'] },
        { title: 'Help', links: ['FAQs', 'Track Order', 'Returns', 'Contact Us', 'Size Guide'] },
        { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog', 'Affiliates'] },
      ].map(col => (
        <div key={col.title} className="footer-col">
          <h4>{col.title}</h4>
          <ul>
            {col.links.map(link => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="footer-bottom">
      <div className="footer-bottom-inner">
        <p>© 2025 Shopper Fashion Pvt Ltd. All rights reserved.</p>
        <div className="footer-payments">
          {['Visa', 'Mastercard', 'UPI', 'Paytm', 'PhonePe'].map(p => (
            <span key={p} className="payment-chip">{p}</span>
          ))}
        </div>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
