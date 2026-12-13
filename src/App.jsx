import React, { useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig, motion as Motion } from 'framer-motion';
import Header from './components/Header';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import Products from './components/Products';
import ProductDetailPage from './pages/ProductDetailPage';
import WholesalePage from './pages/WholesalePage';
import ContactPage from './pages/ContactPage';
import PolicyPage from './pages/PolicyPage';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import CartProvider from './context/CartProvider';
import './App.css';

const ScrollToTop = () => {
  const { pathname, key } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, key]);

  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <Motion.main
      key={location.pathname}
      initial={{ opacity: 0, x: -36 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Unified Collection & Products Page */}
        <Route path="/products" element={<Products isPage={true} />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/categories" element={<Navigate to="/products" replace />} />

        <Route path="/wholesale" element={<WholesalePage />} />
        <Route path="/services" element={<Navigate to="/" replace />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Store Policies & Support Routes */}
        <Route path="/return-policy" element={<PolicyPage type="return" />} />
        <Route path="/shipping-policy" element={<PolicyPage type="shipping" />} />
        <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
        <Route path="/terms-of-service" element={<PolicyPage type="terms" />} />
        <Route path="/cookie-policy" element={<PolicyPage type="cookies" />} />
        <Route path="/faq" element={<PolicyPage type="faq" />} />
        <Route path="/policies" element={<Navigate to="/return-policy" replace />} />
        <Route path="/support" element={<Navigate to="/faq" replace />} />
      </Routes>
    </Motion.main>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <Router>
          <ScrollToTop />
          <div className="App">
            <Header />
            <AnimatedRoutes />
            <Footer />
            <CookieConsent />
          </div>
        </Router>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
