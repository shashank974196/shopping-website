import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ToastContainer from './components/Toast/ToastContainer';
import Home from './pages/Home';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';
import Cart from './pages/Cart';
import LoginSignup from './pages/LoginSignup';
import Wishlist from './pages/Wishlist';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/mens"      element={<ShopCategory category="men"   />} />
        <Route path="/womens"    element={<ShopCategory category="women" />} />
        <Route path="/kids"      element={<ShopCategory category="kids"  />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart"      element={<Cart />} />
        <Route path="/wishlist"  element={<Wishlist />} />
        <Route path="/login"     element={<LoginSignup />} />
      </Routes>
      <Footer />
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
