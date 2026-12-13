import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FiShoppingBag,
  FiShoppingCart,
  FiHome,
  FiHeart,
  FiX,
  FiPlus,
  FiMinus,
  FiTrash2,
  FiCheck,
  FiArrowRight,
  FiInfo,
  FiBriefcase,
  FiMail
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/cartContext';
import { TEA_PRODUCTS, formatPrice, buildWhatsAppCartUrl } from '../data/products';
import './Header.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: FiHome },
  { to: '/about', label: 'About', icon: FiInfo },
  { to: '/products', label: 'Products', icon: FiShoppingBag },
  { to: '/wholesale', label: 'Wholesale', icon: FiBriefcase },
  { to: '/contact', label: 'Contact', icon: FiMail }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const {
    cart,
    wishlist,
    wishlistCount,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    orderSubmitted,
    setOrderSubmitted,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    cartItemCount,
    cartSubtotal,
    cartSavings
  } = useCart();

  const isNavActive = (path) => {
    if (path === '/products') {
      return (
        location.pathname === '/products' ||
        location.pathname.startsWith('/product/') ||
        location.pathname.startsWith('/products/')
      );
    }
    return location.pathname === path;
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsCartOpen, setIsWishlistOpen]);

  useEffect(() => {
    if (isCartOpen || isWishlistOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isWishlistOpen]);

  const savedProducts = TEA_PRODUCTS.filter((item) => wishlist.includes(item.id));

  const mobileActiveTab = isCartOpen
    ? 'cart'
    : location.pathname === '/'
      ? 'home'
      : location.pathname === '/about'
        ? 'about'
        : isNavActive('/products')
          ? 'products'
          : location.pathname === '/wholesale'
            ? 'wholesale'
            : location.pathname === '/contact'
              ? 'contact'
              : 'home';

  const handleMobileNavigate = (path) => {
    setIsWishlistOpen(false);
    setIsCartOpen(false);
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Motion.header
        className={`header ${isScrolled ? 'header--scrolled' : ''}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="header-container">
          <Link to="/" className="logo">
            <span className="logo-icon">
              <img
                src="/images/download.png"
                alt="Panji Tea Logo"
                className="logo-img"
              />
            </span>
            <h1>Panji Tea</h1>
          </Link>

          <nav className="nav" aria-label="Primary Navigation">
            <ul>
              {NAV_LINKS.map((item) => {
                const active = isNavActive(item.to);
                return (
                  <li key={item.to}>
                    <Link to={item.to} className={`nav-link ${active ? 'is-active' : ''}`}>
                      {active && (
                        <Motion.span
                          layoutId="header-active-nav"
                          className="nav-active-glass"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="nav-link-text">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            {/* Wishlist Trigger in Top Header (visible on Desktop & Mobile) */}
            <Motion.button
              type="button"
              className="header-wish-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setIsCartOpen(false);
                setIsWishlistOpen(true);
              }}
              aria-label={`Open wishlist with ${wishlistCount} saved teas`}
            >
              <FiHeart className={wishlistCount > 0 ? 'has-items' : ''} />
              <span className="header-action-label">Wishlist</span>
              <Motion.span
                key={wishlistCount}
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                className="header-action-count"
              >
                {wishlistCount}
              </Motion.span>
            </Motion.button>

            {/* Desktop Bag Trigger (Mobile uses Bottom Bar Cart) */}
            <Motion.button
              type="button"
              className="header-bag-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setIsWishlistOpen(false);
                setIsCartOpen(true);
              }}
              aria-label={`Open shopping bag with ${cartItemCount} items`}
            >
              <FiShoppingBag />
              <span className="header-action-label">Bag</span>
              <Motion.span
                key={cartItemCount}
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                className="header-action-count"
              >
                {cartItemCount}
              </Motion.span>
            </Motion.button>
          </div>
        </div>
      </Motion.header>

      {/* Mobile Glassmorphism Bottom Navigation Bar (All Pages + Cart) */}
      <Motion.nav
        className="mobile-bottom-bar"
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Mobile Bottom Navigation"
      >
        <Motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className={`mb-bar-item ${mobileActiveTab === 'home' ? 'is-active' : ''}`}
          onClick={() => handleMobileNavigate('/')}
        >
          <span className="mb-bar-icon">
            <FiHome />
          </span>
          <span className="mb-bar-label-wrap">
            {mobileActiveTab === 'home' && (
              <Motion.span
                layoutId="mobile-bottom-dot"
                className="mb-active-dot"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span>Home</span>
          </span>
        </Motion.button>

        <Motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className={`mb-bar-item ${mobileActiveTab === 'about' ? 'is-active' : ''}`}
          onClick={() => handleMobileNavigate('/about')}
        >
          <span className="mb-bar-icon">
            <FiInfo />
          </span>
          <span className="mb-bar-label-wrap">
            {mobileActiveTab === 'about' && (
              <Motion.span
                layoutId="mobile-bottom-dot"
                className="mb-active-dot"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span>About</span>
          </span>
        </Motion.button>

        <Motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className={`mb-bar-item ${mobileActiveTab === 'products' ? 'is-active' : ''}`}
          onClick={() => handleMobileNavigate('/products')}
        >
          <span className="mb-bar-icon">
            <FiShoppingBag />
          </span>
          <span className="mb-bar-label-wrap">
            {mobileActiveTab === 'products' && (
              <Motion.span
                layoutId="mobile-bottom-dot"
                className="mb-active-dot"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span>Products</span>
          </span>
        </Motion.button>

        <Motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className={`mb-bar-item ${mobileActiveTab === 'wholesale' ? 'is-active' : ''}`}
          onClick={() => handleMobileNavigate('/wholesale')}
        >
          <span className="mb-bar-icon">
            <FiBriefcase />
          </span>
          <span className="mb-bar-label-wrap">
            {mobileActiveTab === 'wholesale' && (
              <Motion.span
                layoutId="mobile-bottom-dot"
                className="mb-active-dot"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span>Wholesale</span>
          </span>
        </Motion.button>

        <Motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className={`mb-bar-item ${mobileActiveTab === 'contact' ? 'is-active' : ''}`}
          onClick={() => handleMobileNavigate('/contact')}
        >
          <span className="mb-bar-icon">
            <FiMail />
          </span>
          <span className="mb-bar-label-wrap">
            {mobileActiveTab === 'contact' && (
              <Motion.span
                layoutId="mobile-bottom-dot"
                className="mb-active-dot"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span>Contact</span>
          </span>
        </Motion.button>

        <Motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className={`mb-bar-item ${mobileActiveTab === 'cart' ? 'is-active' : ''}`}
          onClick={() => {
            setIsWishlistOpen(false);
            setIsCartOpen(true);
          }}
        >
          <span className="mb-bar-icon">
            <FiShoppingCart />
            {cartItemCount > 0 && <span className="mb-bar-badge">{cartItemCount}</span>}
          </span>
          <span className="mb-bar-label-wrap">
            {mobileActiveTab === 'cart' && (
              <Motion.span
                layoutId="mobile-bottom-dot"
                className="mb-active-dot"
                transition={{ type: 'spring', stiffness: 450, damping: 30 }}
              />
            )}
            <span>Cart</span>
          </span>
        </Motion.button>
      </Motion.nav>

      {/* Global Slide-Over Wishlist Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <Motion.div
            className="bag-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIsWishlistOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Saved Teas Wishlist"
          >
            <Motion.aside
              className="bag-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bag-drawer-header">
                <div>
                  <h3>Saved Teas</h3>
                  <span>
                    {wishlistCount} {wishlistCount === 1 ? 'tea' : 'teas'} saved
                  </span>
                </div>
                <button
                  type="button"
                  className="bag-drawer-close"
                  onClick={() => setIsWishlistOpen(false)}
                  aria-label="Close wishlist"
                >
                  <FiX />
                </button>
              </div>

              <div className="bag-drawer-body">
                {savedProducts.length === 0 ? (
                  <div className="bag-drawer-empty">
                    <FiHeart className="bag-empty-icon" />
                    <p>No saved teas yet.</p>
                    <span>Tap the heart icon on any tea to save your favorites here.</span>
                    <button
                      type="button"
                      className="bag-btn bag-btn-primary bag-empty-cta"
                      onClick={() => {
                        setIsWishlistOpen(false);
                        navigate('/products');
                        window.scrollTo(0, 0);
                      }}
                    >
                      Explore Teas <FiArrowRight />
                    </button>
                  </div>
                ) : (
                  <ul className="bag-cart-list">
                    {savedProducts.map((product) => {
                      const defaultVariant = product.variants[1] || product.variants[0];
                      return (
                        <li key={product.id} className="bag-cart-item">
                          <img src={product.image} alt={product.name} />
                          <div className="bag-cart-item-info">
                            <div className="bag-cart-item-top">
                              <h4>{product.name}</h4>
                              <button
                                type="button"
                                className="bag-remove-btn"
                                onClick={() => toggleWishlist(product.id)}
                                aria-label={`Remove ${product.name} from wishlist`}
                              >
                                <FiTrash2 />
                              </button>
                            </div>
                            <div className="bag-cart-item-meta">
                              <span className="bag-size-tag">{defaultVariant.size}</span>
                              <span>{formatPrice(defaultVariant.price)}</span>
                            </div>
                            <div className="bag-wish-actions">
                              <button
                                type="button"
                                className="bag-wish-btn bag-wish-btn--primary"
                                onClick={() => {
                                  addToCart(product, defaultVariant, 1);
                                  setIsWishlistOpen(false);
                                  setIsCartOpen(true);
                                }}
                              >
                                <FiShoppingBag /> Move to Bag
                              </button>
                              <button
                                type="button"
                                className="bag-wish-btn"
                                onClick={() => {
                                  setIsWishlistOpen(false);
                                  navigate(`/product/${product.id}?size=${defaultVariant.size}`);
                                  window.scrollTo(0, 0);
                                }}
                              >
                                View
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </Motion.aside>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* Global Slide-Over Bag / Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <Motion.div
            className="bag-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIsCartOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            <Motion.aside
              className="bag-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bag-drawer-header">
                <div>
                  <h3>Your Tea Bag</h3>
                  <span>
                    {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <button
                  type="button"
                  className="bag-drawer-close"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close bag"
                >
                  <FiX />
                </button>
              </div>

              <div className="bag-drawer-body">
                {orderSubmitted ? (
                  <div className="bag-order-confirm">
                    <div className="bag-confirm-icon">
                      <FiCheck />
                    </div>
                    <h4>Order Request Received</h4>
                    <p>
                      Thank you for choosing Panji Tea! Need bulk pricing or custom packaging?
                      Reach us anytime via our Contact or Wholesale page.
                    </p>
                    <button
                      type="button"
                      className="bag-btn bag-btn-primary"
                      onClick={() => {
                        setOrderSubmitted(false);
                        setIsCartOpen(false);
                        navigate('/contact');
                        window.scrollTo(0, 0);
                      }}
                    >
                      Contact Tea Specialist
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="bag-drawer-empty">
                    <FiShoppingBag className="bag-empty-icon" />
                    <p>Your tea bag is empty.</p>
                    <span>Select a pack size on any tea to add it or order via WhatsApp.</span>
                  </div>
                ) : (
                  <ul className="bag-cart-list">
                    {cart.map((item) => (
                      <li key={`${item.productId}-${item.size}`} className="bag-cart-item">
                        <img src={item.image} alt={item.name} />
                        <div className="bag-cart-item-info">
                          <div className="bag-cart-item-top">
                            <h4>{item.name}</h4>
                            <button
                              type="button"
                              className="bag-remove-btn"
                              onClick={() => removeFromCart(item.productId, item.size)}
                              aria-label={`Remove ${item.name} ${item.size}`}
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                          <div className="bag-cart-item-meta">
                            <span className="bag-size-tag">{item.size}</span>
                            <span>{formatPrice(item.price)} each</span>
                          </div>
                          <div className="bag-cart-item-bottom">
                            <div className="bag-qty-stepper">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.size, -1)}
                                aria-label="Decrease quantity"
                              >
                                <FiMinus />
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.size, 1)}
                                aria-label="Increase quantity"
                              >
                                <FiPlus />
                              </button>
                            </div>
                            <span className="bag-line-total">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {cart.length > 0 && !orderSubmitted && (
                <div className="bag-drawer-footer">
                  {cartSavings > 0 && (
                    <div className="bag-drawer-savings">
                      <span>Pack Savings</span>
                      <span>-{formatPrice(cartSavings)}</span>
                    </div>
                  )}
                  <div className="bag-drawer-total">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="bag-drawer-actions">
                    <a
                      href={buildWhatsAppCartUrl(cart, cartSubtotal)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bag-btn bag-btn-primary"
                    >
                      <FaWhatsapp /> Order Bag on WhatsApp
                    </a>
                    {/* <button
                      type="button"
                      className="bag-btn bag-btn-outline"
                      onClick={() => {
                        clearCart();
                        setOrderSubmitted(true);
                      }}
                    >
                      Confirm Order Request
                    </button> */}
                  </div>
                </div>
              )}
            </Motion.aside>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
