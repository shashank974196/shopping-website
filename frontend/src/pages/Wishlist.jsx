import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
  const { allProducts, wishlist, toggleWishlist } = useContext(ShopContext);
  const isLoggedIn = !!localStorage.getItem('auth-token');

  const wishlistProducts = allProducts.filter(p => wishlist.includes(Number(p.id)));

  if (!isLoggedIn) {
    return (
      <div className="wishlist-empty">
        <span>❤️</span>
        <h2>Login to see your Wishlist!</h2>
        <p>Items you wishlist will be saved here for easy access.</p>
        <Link to="/login" className="btn-primary">Login / Sign Up</Link>
      </div>
    );
  }

  if (wishlistProducts.length === 0) {
    return (
      <div className="wishlist-empty">
        <span>💔</span>
        <h2>Your wishlist is empty</h2>
        <p>You have no items in your wishlist. Explore categories to add products.</p>
        <Link to="/" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <main className="wishlist-page">
      <div className="wishlist-inner">
        <h1 className="wishlist-title">My Wishlist <span>({wishlistProducts.length})</span></h1>
        <div className="wishlist-grid">
          {wishlistProducts.map(p => (
            <ProductCard
              key={p.id} id={p.id} name={p.name}
              image={p.image} new_price={p.new_price}
              old_price={p.old_price} category={p.category}
              rating={p.rating} reviews={p.reviews}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Wishlist;
