import React, { createContext, useEffect, useState, useCallback } from 'react';

export const ShopContext = createContext(null);

const API = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4001';

const getDefaultCart = () => {
  let cart = {};
  for (let i = 0; i < 300; i++) cart[i] = 0;
  return cart;
};

const ShopContextProvider = ({ children }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [cartItems, setCartItems]     = useState(getDefaultCart());
  const [wishlist, setWishlist]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [toasts, setToasts]           = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser]               = useState(null);

  // ── TOAST ──────────────────────────────────────────────────────────────────
  const showToast = useCallback((message, type = 'default') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  // ── FETCH ALL PRODUCTS ────────────────────────────────────────────────────
  useEffect(() => {
    setLoading(true);
    fetch(`${API}/allproducts`)
      .then(r => r.json())
      .then(data => { setAllProducts(data); setLoading(false); })
      .catch(() => setLoading(false));

    const token = localStorage.getItem('auth-token');
    if (token) {
      // Load saved cart
      fetch(`${API}/getcart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'auth-token': token },
        body: '',
      }).then(r => r.json()).then(data => setCartItems(data));

      // Load wishlist
      fetch(`${API}/wishlist`, {
        headers: { 'auth-token': token },
      }).then(r => r.json()).then(data => setWishlist(data));

      // Load profile
      fetch(`${API}/profile`, {
        headers: { 'auth-token': token },
      }).then(r => r.json()).then(data => setUser(data));
    }
  }, []);

  // ── CART ──────────────────────────────────────────────────────────────────
  const addToCart = useCallback((itemId) => {
    setCartItems(prev => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
    const token = localStorage.getItem('auth-token');
    if (token) {
      fetch(`${API}/addtocart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'auth-token': token },
        body: JSON.stringify({ itemId }),
      });
    }
    const product = allProducts.find(p => p.id === Number(itemId));
    showToast(`${product?.name?.split(' ')[0] || 'Item'} added to bag!`, 'success');
  }, [allProducts, showToast]);

  const removeFromCart = useCallback((itemId) => {
    setCartItems(prev => ({ ...prev, [itemId]: Math.max((prev[itemId] || 0) - 1, 0) }));
    const token = localStorage.getItem('auth-token');
    if (token) {
      fetch(`${API}/removefromcart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'auth-token': token },
        body: JSON.stringify({ itemId }),
      });
    }
  }, []);

  const clearCartItem = useCallback((itemId) => {
    setCartItems(prev => ({ ...prev, [itemId]: 0 }));
  }, []);

  // ── WISHLIST ──────────────────────────────────────────────────────────────
  const toggleWishlist = useCallback((productId) => {
    const token = localStorage.getItem('auth-token');
    if (!token) { showToast('Please login to save wishlist', 'error'); return; }
    const isWishlisted = wishlist.includes(Number(productId));
    if (isWishlisted) {
      setWishlist(prev => prev.filter(id => id !== Number(productId)));
      showToast('Removed from wishlist');
    } else {
      setWishlist(prev => [...prev, Number(productId)]);
      showToast('Added to wishlist ❤️', 'success');
    }
    fetch(`${API}/wishlist/toggle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'auth-token': token },
      body: JSON.stringify({ productId }),
    });
  }, [wishlist, showToast]);

  // ── TOTALS ────────────────────────────────────────────────────────────────
  const getTotalCartAmount = useCallback(() => {
    let total = 0;
    for (const itemId in cartItems) {
      if (cartItems[itemId] > 0) {
        const item = allProducts.find(p => p.id === Number(itemId));
        if (item) total += cartItems[itemId] * item.new_price;
      }
    }
    return total;
  }, [cartItems, allProducts]);

  const getTotalCartItems = useCallback(() => {
    return Object.values(cartItems).reduce((sum, qty) => sum + (qty > 0 ? qty : 0), 0);
  }, [cartItems]);

  const getTotalDiscount = useCallback(() => {
    let total = 0;
    for (const itemId in cartItems) {
      if (cartItems[itemId] > 0) {
        const item = allProducts.find(p => p.id === Number(itemId));
        if (item) total += cartItems[itemId] * (item.old_price - item.new_price);
      }
    }
    return total;
  }, [cartItems, allProducts]);

  // ── LOGOUT ────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    localStorage.removeItem('auth-token');
    setCartItems(getDefaultCart());
    setWishlist([]);
    setUser(null);
    window.location.replace('/');
  }, []);

  const contextValue = {
    allProducts, loading, cartItems, wishlist, toasts, searchQuery, user,
    setSearchQuery, addToCart, removeFromCart, clearCartItem,
    toggleWishlist, getTotalCartAmount, getTotalCartItems, getTotalDiscount,
    showToast, logout, API,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
