import React, { useContext, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import './Product.css';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const Product = () => {
  const { productId }  = useParams();
  const { allProducts, addToCart, toggleWishlist, wishlist } = useContext(ShopContext);
  const [selectedSize, setSelectedSize] = useState('');
  const [sizeError, setSizeError]       = useState(false);
  const [activeImg, setActiveImg]       = useState(0);

  const product = allProducts.find(p => p.id === Number(productId));

  if (!product) {
    return (
      <div className="product-not-found">
        <span>😕</span>
        <h2>Product not found</h2>
        <Link to="/" className="btn-primary">Go Home</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(Number(product.id));
  const discount = product.old_price > product.new_price
    ? Math.round(((product.old_price - product.new_price) / product.old_price) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addToCart(product.id);
  };

  const related = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const stars = Array.from({ length: 5 }, (_, i) =>
    i < Math.round(product.rating || 4) ? '★' : '☆'
  );

  return (
    <main className="product-page">
      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <Link to="/">Home</Link> /
        <Link to={`/${product.category}s`}>{product.category?.charAt(0).toUpperCase() + product.category?.slice(1)}</Link> /
        <span>{product.name}</span>
      </div>

      <div className="product-layout">
        {/* ── IMAGE GALLERY ── */}
        <div className="product-gallery">
          <div className="product-thumbs">
            {[product.image, product.image, product.image, product.image].map((img, i) => (
              <button
                key={i}
                className={`product-thumb ${activeImg === i ? 'active' : ''}`}
                onClick={() => setActiveImg(i)}
              >
                <img src={img} alt={`View ${i+1}`} onError={e => e.target.style.opacity='.3'} />
              </button>
            ))}
          </div>
          <div className="product-main-img-wrap">
            <img src={product.image} alt={product.name} className="product-main-img"
              onError={e => { e.target.style.display='none'; }} />
            {discount > 0 && <span className="product-main-badge">{discount}% OFF</span>}
            <button
              className={`product-wishlist-main ${isWishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product.id)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>
        </div>

        {/* ── PRODUCT DETAILS ── */}
        <div className="product-details">
          <p className="product-detail-category">{product.category?.toUpperCase()}</p>
          <h1 className="product-detail-name">{product.name}</h1>

          {/* Rating */}
          <div className="product-rating-row">
            <span className="detail-stars">{stars.join('')}</span>
            <span className="detail-rating">{product.rating || 4.2}</span>
            <span className="detail-reviews">({(product.reviews || 128).toLocaleString()} ratings)</span>
          </div>

          {/* Price */}
          <div className="product-price-row">
            <span className="detail-price-new">₹{product.new_price.toLocaleString('en-IN')}</span>
            {discount > 0 && (
              <>
                <span className="detail-price-old">₹{product.old_price.toLocaleString('en-IN')}</span>
                <span className="detail-discount">{discount}% off</span>
              </>
            )}
          </div>
          {discount > 0 && <p className="detail-tax">Inclusive of all taxes. Free delivery</p>}

          {/* Size selector */}
          <div className="product-size-section">
            <div className="size-header">
              <h3>Select Size</h3>
              <button className="size-guide-btn">Size Guide</button>
            </div>
            {sizeError && <p className="size-error">⚠️ Please select a size to continue</p>}
            <div className="size-grid">
              {SIZES.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => { setSelectedSize(size); setSizeError(false); }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="product-cta">
            <button className="cta-cart btn-primary" onClick={handleAddToCart}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              Add to Bag
            </button>
            <button className={`cta-wish btn-outline ${isWishlisted ? 'wishlisted' : ''}`} onClick={() => toggleWishlist(product.id)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          {/* Features */}
          <div className="product-features">
            {['Free Delivery on ₹499+', '10 day Easy Returns', '100% Authentic', 'Secure Payment'].map(f => (
              <div key={f} className="feature-item">
                <span>✓</span> {f}
              </div>
            ))}
          </div>

          {/* Product Info */}
          <div className="product-info-box">
            <div className="info-row"><span>Category</span><span>{product.category}</span></div>
            <div className="info-row"><span>SKU</span><span>SHP-{product.id.toString().padStart(4, '0')}</span></div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="related-products">
          <div className="section-heading">
            <h2>You May Also Like</h2>
            <span className="accent-line"/>
          </div>
          <div className="related-grid">
            {related.map(item => (
              <div key={item.id} className="related-card" onClick={() => { window.scrollTo(0,0); }}>
                <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.name} onError={e=>e.target.style.display='none'} />
                  <div className="related-info">
                    <p className="related-name">{item.name}</p>
                    <p className="related-price">₹{item.new_price.toLocaleString('en-IN')}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default Product;
