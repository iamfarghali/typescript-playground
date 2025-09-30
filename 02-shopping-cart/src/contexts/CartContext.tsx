import { createContext, useContext, type ReactNode } from 'react';
import type { Cart, CartContextType, Product, ReducerAction } from '../types';
import { useLocalStorageReducer } from '../hooks/useLocalStorageReducer';

function reducer(cart: Cart, action: ReducerAction): Cart {
  switch (action.type) {
    case 'add': {
      const isAdded =
        cart.items.filter(
          (item) => item.product.id === action.payload.product.id
        ).length > 0;
      if (isAdded) return cart;
      return { ...cart, items: [action.payload, ...cart.items] };
    }
    case 'delete': {
      const updatedItems = cart.items.filter(
        (item) => item.product.id !== action.payload
      );
      return { ...cart, items: updatedItems };
    }
    case 'increaseQuantity': {
      const updatedItems = cart.items.map((item) =>
        item.product.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      return { ...cart, items: updatedItems };
    }
    case 'decreaseQuantity': {
      const updatedItems = cart.items.map((item) => {
        if (item.product.id === action.payload && item.quantity !== 1) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      });
      return { ...cart, items: updatedItems };
    }
    default: {
      return cart;
    }
  }
}

const initState: Cart = {
  items: [],
};
const CartContext = createContext<CartContextType | null>(null);

type CartProviderProps = { children: ReactNode };
export default function CartProvider({ children }: CartProviderProps) {
  const [cart, dispatch] = useLocalStorageReducer('cart', reducer, initState);

  // Operations on cart
  function handleAddItem(product: Product) {
    dispatch({
      type: 'add',
      payload: {
        product: {
          id: product.id,
          name: product.name,
          description: product.description,
          image: product.image,
          price: product.price,
          rating: product.rating,
        },
        quantity: 1,
      },
    });
  }
  function handleDeleteItem(productId: string) {
    dispatch({
      type: 'delete',
      payload: productId,
    });
  }
  function handleIncreaseItem(productId: string) {
    dispatch({
      type: 'increaseQuantity',
      payload: productId,
    });
  }
  function handleDecreaseItem(productId: string) {
    dispatch({
      type: 'decreaseQuantity',
      payload: productId,
    });
  }

  const value = {
    cart,
    onAddItem: handleAddItem,
    onDeleteItem: handleDeleteItem,
    onIncreaseQuantity: handleIncreaseItem,
    onDecreaseQuantity: handleDecreaseItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/* eslint-disable react-refresh/only-export-components */
export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
