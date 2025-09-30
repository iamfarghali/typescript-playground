import { useCart } from '../contexts/CartContext';
import type { Product } from '../types';
import { Button } from './ui/Button';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { onAddItem } = useCart();
  return (
    <div className="flex flex-col gap-3 border border-gray-400 rounded-xl overflow-hidden max-w-[290px]">
      {/* Image */}
      <div>
        <img src={product.image} alt={product.name} />
      </div>

      {/* Name & Description */}
      <div className="flex flex-col flex-1 px-3 gap-1 mb-3">
        <h3 className="text-xl text-gray-800 font-medium">{product.name}</h3>
        <p className="text-gray-600 font-light">{product.description}</p>
      </div>

      {/* Category / Brand & Price */}
      <div className="px-3">
        <p className="flex justify-between items-center">
          <span className="text-xs text-yellow-600">
            <a
              href={`#${product.category.replace(' ', '-')}`}
              className="underline"
            >
              {product.category}
            </a>{' '}
            /{' '}
            <a href={`#${product.brand}`} className="underline">
              {product.brand}
            </a>
          </span>
          <span>{product.price}$</span>
        </p>
      </div>

      {/* Controls */}
      <div>
        <Button
          onClick={() => onAddItem(product)}
          className="w-full font-bold p-2"
        >
          Add to cart
        </Button>
      </div>
    </div>
  );
}
