import { createContext, useContext, type ReactNode } from 'react';
import type {
  CartItemProduct,
  CartItem,
  Cart,
  CartContextValue,
  CartAction,
  Product,
} from '../types';
import { useLocalStorageReducer } from '../hooks/useLocalStorageReducer';

function reducer(cart: Cart, action: CartAction): Cart {
  switch (action.type) {
    case 'add': {
      const isAdded =
        cart.items.filter((item) => item.product.id === action.payload.id)
          .length > 0;
      if (isAdded) return cart;

      const { id, image, name, description, price, rating }: CartItemProduct =
        action.payload;
      const newItem: CartItem = {
        product: { id, name, description, price, rating, image },
        quantity: 1,
      };
      return { ...cart, items: [newItem, ...cart.items] };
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
      const _exhaustive: never = action;
      console.error(_exhaustive);
      return cart;
    }
  }
}

const initState: Cart = {
  items: [],
};
const CartContext = createContext<CartContextValue | null>(null);

type CartProviderProps = { children: ReactNode };

export default function CartProvider({ children }: CartProviderProps) {
  const [cart, dispatch] = useLocalStorageReducer('cart', reducer, initState);

  // Operations on cart
  function handleAddItem(product: Product) {
    dispatch({
      type: 'add',
      payload: product,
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

  const value: CartContextValue = {
    cart,
    onAddItem: handleAddItem,
    onDeleteItem: handleDeleteItem,
    onIncreaseQuantity: handleIncreaseItem,
    onDecreaseQuantity: handleDecreaseItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/* eslint-disable react-refresh/only-export-components */
export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
