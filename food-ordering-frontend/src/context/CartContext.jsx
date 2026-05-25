import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated, showToast } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8080/api/cart');
      setCart(res.data);
    } catch (err) {
      console.error("Error fetching cart", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      setCart(null);
    }
  }, [isAuthenticated]);

  const addToCart = async (foodItemId, quantity = 1) => {
    if (!isAuthenticated) {
      showToast('Please login to add items to cart.', 'error');
      return;
    }
    try {
      const res = await axios.post(`http://localhost:8080/api/cart/add?foodItemId=${foodItemId}&quantity=${quantity}`);
      setCart(res.data);
      showToast('Item added to cart!', 'success');
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Failed to add item to cart';
      showToast(errMsg, 'error');
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    try {
      const res = await axios.put(`http://localhost:8080/api/cart/update?cartItemId=${cartItemId}&quantity=${quantity}`);
      setCart(res.data);
      if (quantity <= 0) {
        showToast('Item removed from cart.', 'info');
      } else {
        showToast('Cart updated.', 'success');
      }
    } catch (err) {
      showToast('Failed to update quantity.', 'error');
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const res = await axios.delete(`http://localhost:8080/api/cart/remove/${cartItemId}`);
      setCart(res.data);
      showToast('Item removed from cart.', 'info');
    } catch (err) {
      showToast('Failed to remove item.', 'error');
    }
  };

  const clearCart = async () => {
    try {
      const res = await axios.delete('http://localhost:8080/api/cart/clear');
      setCart(res.data);
      showToast('Cart cleared.', 'info');
    } catch (err) {
      showToast('Failed to clear cart.', 'error');
    }
  };

  const cartCount = cart?.cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;
  const cartTotal = cart?.totalAmount || 0.0;

  return (
    <CartContext.Provider value={{
      cart,
      loading,
      cartCount,
      cartTotal,
      fetchCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
