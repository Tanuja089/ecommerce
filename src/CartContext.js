import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Fetch cart from backend
  const fetchCart = async () => {
  try {
    const response = await axios.get('http://localhost:5000/api/cart');
    // Map qty to quantity for consistency
    setCart(response.data.items.map(item => ({ ...item, quantity: item.qty })) || []);
  } catch (err) {
    console.error('Error fetching cart:', err);
  }
};

  useEffect(() => {
    fetchCart();
  }, []);

  // Add to cart via API
  const addToCart = async (product) => {
    try {
      await axios.post('http://localhost:5000/api/cart', { productId: product.id, qty: 1 });
      fetchCart(); // Refresh cart
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  // Update quantity (simulate via add/remove or custom logic)
  const updateQuantity = async (id, qty) => {
    if (qty <= 0) {
      removeItem(id);
      return;
    }
    try {
      // For simplicity, remove and re-add (backend doesn't have direct update)
      await axios.delete(`http://localhost:5000/api/cart/${id}`);
      const item = cart.find(i => i.id === id);
      if (item) await axios.post('http://localhost:5000/api/cart', { productId: item.productId, qty });
      fetchCart();
    } catch (err) {
      console.error('Error updating quantity:', err);
    }
  };

  // Remove item via API
  const removeItem = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${id}`);
      fetchCart();
    } catch (err) {
      console.error('Error removing item:', err);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeItem, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};