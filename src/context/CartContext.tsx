"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { CartItem, Product } from "@/types";

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, options?: { color?: string }) => void;
  removeFromCart: (productId: string, options?: { color?: string }) => void;
  updateQuantity: (productId: string, quantity: number, options?: { color?: string }) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, quantity = 1, options?: { color?: string }) => {
    setItems((prev) => {
      const existingItem = prev.find((item) =>
        item.product.id === product.id && JSON.stringify(item.options || {}) === JSON.stringify(options || {})
      );
      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id && JSON.stringify(item.options || {}) === JSON.stringify(options || {})
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, options }];
    });
  };

  const removeFromCart = (productId: string, options?: { color?: string }) => {
    setItems((prev) =>
      prev.filter((item) =>
        item.product.id !== productId || (options && JSON.stringify(item.options || {}) !== JSON.stringify(options || {}))
      )
    );
  };

  const updateQuantity = (productId: string, quantity: number, options?: { color?: string }) => {
    if (quantity <= 0) {
      removeFromCart(productId, options);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && (!options || JSON.stringify(item.options || {}) === JSON.stringify(options || {}))
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
