import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ id, name, image, new_price, old_price, category, rating = 4.2, reviews = 128 }) => {
  const { addToCart, toggleWishlist, wishlist } = useContext(ShopContext);
  const [imgError, setImgError]   = useState(false);
  const [adding, setAdding]       = useState(false);

  const isWishlisted = wishlist.includes(Number(id));
  const discount     = old_price > new_price
    ? Math.round(((old_price - new_price) / old_price) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    addToCart(id);
    setTimeout(() => setAdding(false), 600);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
  };

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating) ? '★' : '☆');

  return (
    <div className="product-card">
      <Link to={`/product/${id}`} className="product-card-link">
        {/* Image */}
        <div className="product-card-img-wrap">
          {!imgError ? (
            <img
              src={image}
              alt={name}
              className="product-card-img"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="product-card-img-fallback">
              <span>👗</span>
              <p>{category}</p>
            </div>
          )}

          {/* Badges */}
          {discount >= 10 && (
            <span className="product-badge badge-discount">{discount}% OFF</span>
          )}

          {/* Wishlist button */}
          <button
            className={`product-wishlist-btn ${isWishlisted ? 'wishlisted' : ''}`}
            onClick={handleWishlist}
            aria-label="Add to wishlist"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </button>

          {/* Quick Add overlay */}
          <button
            className={`product-quick-add ${adding ? 'adding' : ''}`}
            onClick={handleAddToCart}
          >
            {adding ? '✓ Added!' : 'Add to Bag'}
          </button>
        </div>

        {/* Info */}
        <div className="product-card-info">
          <p className="product-card-category">{category?.toUpperCase()}</p>
          <h3 className="product-card-name">{name}</h3>
          <div className="product-card-rating">
            <span className="stars">{stars.join('')}</span>
            <span className="rating-val">{rating}</span>
            <span className="rating-count">({reviews.toLocaleString()})</span>
          </div>
          <div className="product-card-prices">
            <span className="price-new">₹{new_price.toLocaleString('en-IN')}</span>
            {old_price > new_price && (
              <>
                <span className="price-old">₹{old_price.toLocaleString('en-IN')}</span>
                <span className="price-discount">{discount}% off</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
