import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="py-16 flex flex-col gap-2 items-center justify-center">
      <h1 className="text-2xl text-red-700">404 Not Found</h1>
      <Link to="/">Home</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/products">Products</Link>
    </div>
  );
}
