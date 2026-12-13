import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { CartContext } from './cartContext';

const readStoredJson = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => readStoredJson('panji_tea_cart', []));
  const [wishlist, setWishlist] = useState(() => readStoredJson('panji_tea_wishlist', []));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem('panji_tea_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem('panji_tea_wishlist', JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  const addToCart = useCallback((product, variant, qty = 1) => {
    setOrderSubmitted(false);
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.size === variant.size
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.image,
          size: variant.size,
          price: variant.price,
          originalPrice: variant.originalPrice,
          quantity: qty
        }
      ];
    });
  }, []);

  const updateCartQty = useCallback((productId, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartSavings = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + Math.max(0, item.originalPrice - item.price) * item.quantity,
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      wishlistCount: wishlist.length,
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
    }),
    [
      cart,
      wishlist,
      isCartOpen,
      isWishlistOpen,
      orderSubmitted,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      cartItemCount,
      cartSubtotal,
      cartSavings
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
