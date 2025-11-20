import React, { createContext, useContext, useState } from 'react';

interface CartContextProps {
  total: number;
  count: number;
  addItem: (price: number, qty?: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);

  const addItem = (price: number, qty: number = 1) => {
    setCount(c => c + qty);
    setTotal(t => t + price * qty);
  };

  const clearCart = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <CartContext.Provider value={{ total, count, addItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
    
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
