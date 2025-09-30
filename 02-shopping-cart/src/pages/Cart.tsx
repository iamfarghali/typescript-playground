import CartList from '../components/CartList';
import { useCart } from '../contexts/CartContext';

export default function Cart() {
  const { cart } = useCart();

  return (
    // <div className="grid grid-cols-1 md:grid-cols-[9fr_1fr] md:gap-x-6">
    <div className="">
      {/* shopping cart */}
      <section className="px-4 py-2">
        <header className="flex items-center justify-between border-b-2 border-gray-100 text-xl font-bold py-2 pr-6">
          <h2>Shopping Cart</h2>
          <p>{cart.items.length > 0 ? `${cart.items.length} items` : ``}</p>
        </header>

        <CartList />
      </section>
    </div>
  );
}
