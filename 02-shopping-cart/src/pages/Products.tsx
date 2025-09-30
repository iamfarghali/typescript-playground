import ProductList from '../components/ProductList';
import type { Product } from '../types';
import { useFetch } from '../hooks/useFetch';

export default function Products() {
  const {
    data: products,
    isLoading,
    error,
  } = useFetch<Product[]>('/products.json');

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-700">{error}</p>}
      {!isLoading && !error && products && <ProductList products={products} />}
    </div>
  );
}
