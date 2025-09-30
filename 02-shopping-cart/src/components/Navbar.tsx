import { NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function Navbar() {
  const { cart } = useCart();

  // console.log(cart);

  return (
    <nav className="flex items-center justify-between mb-8 px-6 py-4">
      <h1>Shopping Cart</h1>
      <div>
        <ul className="flex items-center gap-2">
          <li key="product">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? 'text-amber-600 underline' : ''
              }
            >
              Products
            </NavLink>
          </li>
          <li key="cart">
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? 'text-amber-600 underline' : ''
              }
            >
              Cart {cart.items.length > 0 ? `(${cart.items.length})` : ''}
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
