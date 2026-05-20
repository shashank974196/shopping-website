import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import './Cart.css';

const Cart = () => {
  const { allProducts, cartItems, addToCart, removeFromCart, clearCartItem,
          getTotalCartAmount, getTotalDiscount } = useContext(ShopContext);

  const cartProductList = allProducts.filter(p => cartItems[p.id] > 0);
  const subtotal  = getTotalCartAmount();
  const discount  = getTotalDiscount();
  const delivery  = subtotal >= 499 ? 0 : 49;
  const total     = subtotal + delivery;
  const isLoggedIn = !!localStorage.getItem('auth-token');

  if (cartProductList.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon">🛍️</div>
        <h2>Your bag is empty!</h2>
        <p>Looks like you haven't added anything to your bag yet.</p>
        <Link to="/" className="btn-primary cart-empty-btn">Start Shopping</Link>
      </div>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-inner">
        <h1 className="cart-title">My Bag <span>({cartProductList.length} item{cartProductList.length > 1 ? 's' : ''})</span></h1>

        <div className="cart-layout">
          {/* ── ITEMS ── */}
          <div className="cart-items">
            {cartProductList.map(product => {
              const qty = cartItems[product.id];
              const disc = product.old_price > product.new_price
                ? Math.round(((product.old_price - product.new_price) / product.old_price) * 100)
                : 0;
              return (
                <div key={product.id} className="cart-item">
                  <Link to={`/product/${product.id}`} className="cart-item-img">
                    <img src={product.image} alt={product.name}
                      onError={e => { e.target.src = ''; e.target.alt = ''; }}
                    />
                  </Link>
                  <div className="cart-item-details">
                    <div className="cart-item-header">
                      <div>
                        <p className="cart-item-category">{product.category?.toUpperCase()}</p>
                        <Link to={`/product/${product.id}`}>
                          <h3 className="cart-item-name">{product.name}</h3>
                        </Link>
                      </div>
                      <button className="cart-item-remove" onClick={() => clearCartItem(product.id)} title="Remove">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                      </button>
                    </div>
                    <div className="cart-item-price-row">
                      <span className="cart-price-new">₹{product.new_price.toLocaleString('en-IN')}</span>
                      {disc > 0 && (
                        <>
                          <span className="cart-price-old">₹{product.old_price.toLocaleString('en-IN')}</span>
                          <span className="cart-price-disc">{disc}% off</span>
                        </>
                      )}
                    </div>
                    <div className="cart-item-qty">
                      <button className="qty-btn" onClick={() => removeFromCart(product.id)} disabled={qty <= 1}>−</button>
                      <span className="qty-val">{qty}</span>
                      <button className="qty-btn" onClick={() => addToCart(product.id)}>+</button>
                    </div>
                    <p className="cart-item-total">Item Total: <strong>₹{(product.new_price * qty).toLocaleString('en-IN')}</strong></p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── PRICE SUMMARY ── */}
          <div className="cart-summary">
            <h3 className="summary-title">PRICE DETAILS</h3>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Price ({cartProductList.length} item{cartProductList.length > 1 ? 's' : ''})</span>
                <span>₹{(subtotal + discount).toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div className="summary-row discount">
                  <span>Discount</span>
                  <span>− ₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span className={delivery === 0 ? 'free-delivery' : ''}>
                  {delivery === 0 ? 'FREE ✓' : `₹${delivery}`}
                </span>
              </div>
            </div>
            <div className="summary-total">
              <span>Total Amount</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            {discount > 0 && (
              <div className="summary-saving">
                You will save ₹{discount.toLocaleString('en-IN')} on this order
              </div>
            )}

            {/* Promo */}
            <div className="summary-promo">
              <input type="text" placeholder="Enter promo code" className="promo-input" />
              <button className="promo-btn">Apply</button>
            </div>

            {isLoggedIn ? (
              <button className="checkout-btn btn-primary">Proceed to Checkout →</button>
            ) : (
              <Link to="/login" className="checkout-btn btn-primary">Login to Checkout →</Link>
            )}

            <div className="summary-secure">
              🔒 Safe and Secure Payments. Easy returns. 100% Authentic products.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
