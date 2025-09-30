import type { Product } from '../types';
import ProductCard from './ProductCard';

type ProductListProps = {
  products: Product[] | [];
};

export default function ProductList({ products }: ProductListProps) {
  if (products.length === 0) return <p>No Products Found!</p>;
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(0,290px))] gap-x-4 gap-y-12 justify-center">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
