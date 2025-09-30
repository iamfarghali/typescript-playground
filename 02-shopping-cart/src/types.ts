export type CartItem = {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    rating: number;
    image: string;
  };
  quantity: number;
};
export type Cart = {
  items: CartItem[] | [];
};
export type ReducerAction =
  | { type: 'add'; payload: CartItem }
  | {
      type: 'delete' | 'increaseQuantity' | 'decreaseQuantity';
      payload: string;
    };

export type CartContextType = {
  cart: Cart;
  onAddItem: (product: Product) => void;
  onDeleteItem: (productId: string) => void;
  onIncreaseQuantity: (productId: string) => void;
  onDecreaseQuantity: (productId: string) => void;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  stock: number;
  rating: number;
  image: string;
};
