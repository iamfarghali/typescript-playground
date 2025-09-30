import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import CartItem from './CartItem';

export default function CartList() {
  const { cart, onIncreaseQuantity, onDecreaseQuantity, onDeleteItem } =
    useCart();
  const { items } = cart;
  const isCartEmpty = items.length === 0;

  return (
    <section className="">
      <header className="my-6 py-2 px-2 border-b border-gray-200 grid grid-cols-[minmax(0,6fr)_repeat(4,minmax(0,1fr))] gap-x-4">
        <p>Product</p>
        <p>Quantity</p>
        <p>Price</p>
        <p>Total</p>
      </header>

      <section className="flex flex-col gap-6">
        {isCartEmpty && (
          <p className="text-center">
            You've no products yet! Go back to{' '}
            <Link to="/products" className="text-amber-700 underline">
              Products
            </Link>
          </p>
        )}

        {!isCartEmpty && (
          <>
            {items.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                onIncrease={onIncreaseQuantity}
                onDecrease={onDecreaseQuantity}
                onDelete={onDeleteItem}
              />
            ))}
          </>
        )}
      </section>
    </section>
  );
}
