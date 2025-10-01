type ProductId = string;
export type Product = {
  id: ProductId;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  stock: number;
  rating: number;
  image: string;
};
export type CartItemProduct = Omit<Product, 'brand' | 'stock' | 'category'>;
export type CartItem = {
  product: CartItemProduct;
  quantity: number;
};
export type Cart = {
  items: CartItem[];
};

export type CartAction =
  | { type: 'add'; payload: Product }
  | { type: 'delete'; payload: ProductId }
  | { type: 'increaseQuantity'; payload: ProductId }
  | { type: 'decreaseQuantity'; payload: ProductId };

export type CartContextValue = {
  cart: Cart;
  onAddItem: (product: Product) => void;
  onDeleteItem: (productId: ProductId) => void;
  onIncreaseQuantity: (productId: ProductId) => void;
  onDecreaseQuantity: (productId: ProductId) => void;
};
