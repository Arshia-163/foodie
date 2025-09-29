import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; 
import Navbar from './components/Navbar';
import Home from './components/Home';
import Testimonials from './pages/Testimonial';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Cart from './pages/Cart'; 
import { CartProvider } from './context/CartContext'; 
import { WishlistProvider } from './context/WishlistContext'; 
import AuthPage from './pages/AuthPage'; 
import Admin from './pages/Admin';
import Choose from './pages/Choose';
import Delivery from './pages/Delivery';
import OrderHistory from './pages/OrderHistory';
import StripeSuccess from './pages/StripeSuccess';
import StripeCancel from './pages/StripeCancel';
import WishlistPage from './pages/Wishlist';
import ReviewPage from './pages/Review';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <div>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/review" element={<ReviewPage />} />
              <Route path="/stripe-success" element={<StripeSuccess />} />
              <Route path="/stripe-cancel" element={<StripeCancel />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/auth" element={<AuthPage />} /> 
              <Route path="/admin" element={<Admin />}></Route>
            </Routes>
            <Footer />
          </div>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
