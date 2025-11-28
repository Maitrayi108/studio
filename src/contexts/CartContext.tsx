"use client";

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import type { CartItem as CartItemType, Product } from '@/lib/types';
import { products as allProducts } from '@/lib/placeholder-data';
import { useToast } from "@/hooks/use-toast";

type CartState = {
  items: Map<string, number>; // Map of productId to quantity
};

type CartAction =
  | { type: 'ADD_ITEM'; productId: string; quantity: number }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  items: (CartItemType & { product: Product })[];
  itemCount: number;
  totalPrice: number;
} | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  const newItems = new Map(state.items);

  switch (action.type) {
    case 'ADD_ITEM': {
      const currentQuantity = newItems.get(action.productId) || 0;
      newItems.set(action.productId, currentQuantity + action.quantity);
      return { ...state, items: newItems };
    }
    case 'REMOVE_ITEM': {
      newItems.delete(action.productId);
      return { ...state, items: newItems };
    }
    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        newItems.delete(action.productId);
      } else {
        newItems.set(action.productId, action.quantity);
      }
      return { ...state, items: newItems };
    }
    case 'CLEAR_CART': {
      return { ...state, items: new Map() };
    }
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: new Map() });

  const items = Array.from(state.items.entries()).map(([id, quantity]) => {
    const product = allProducts.find(p => p.id === id);
    if (!product) throw new Error(`Product with id ${id} not found`);
    return { id, quantity, product };
  });

  const itemCount = Array.from(state.items.values()).reduce((sum, quantity) => sum + quantity, 0);

  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, items, itemCount, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  const { toast } = useToast();

  const addToCart = (productId: string, quantity = 1) => {
    context.dispatch({ type: 'ADD_ITEM', productId, quantity });
    const product = allProducts.find(p => p.id === productId);
    toast({
      title: "Added to Cart",
      description: `${quantity} x ${product?.name}`,
    });
  };
  
  const removeFromCart = (productId: string) => {
    context.dispatch({ type: 'REMOVE_ITEM', productId });
    const product = allProducts.find(p => p.id === productId);
    toast({
      title: "Removed from Cart",
      description: `${product?.name}`,
      variant: 'destructive'
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    context.dispatch({ type: 'UPDATE_QUANTITY', productId, quantity });
  };
  
  const clearCart = () => {
    context.dispatch({ type: 'CLEAR_CART' });
  };

  return { ...context, addToCart, removeFromCart, updateQuantity, clearCart };
}
