import type { CartItem } from '../types';
import { Button } from './ui/Button';

type CartItemProps = {
  item: CartItem;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onDelete: (productId: string) => void;
};

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onDelete,
}: CartItemProps) {
  const { product, quantity } = item;

  return (
    <article className="grid grid-cols-[minmax(0,6fr)_repeat(4,minmax(0,1fr))] gap-x-4 items-center content-center">
      <div className="flex items-center gap-3">
        <div className="max-w-22 max-h-22 overflow-hidden">
          <img
            className="w-full h-full object-cover object-center rounded-xl"
            src={product.image}
            alt={product.name}
          />
        </div>
        <div className="text-sm flex flex-col gap-1">
          <h3 className="text-base">{product.name}</h3>
          <p className="max-w-5/6 text-xs text-gray-600">
            ${product.description}
          </p>
        </div>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-1">
        <Button
          className={`w-6 h-6 rounded-full`}
          onClick={() => onDecrease(product.id)}
          disabled={quantity === 1}
        >
          -
        </Button>
        <span>{quantity}</span>
        <Button
          className="w-6 h-6 rounded-full"
          onClick={() => onIncrease(product.id)}
        >
          +
        </Button>
      </div>

      {/* Prices */}
      <p className="text-xs">${product.price}</p>
      <p className="text-xs">${(product.price * quantity).toFixed(2)}</p>

      {/* Delete */}
      <Button
        className="text-xs bg-red-600 hover:bg-red-800 text-white px-2 py-1 rounded-md"
        onClick={() => onDelete(product.id)}
      >
        Delete
      </Button>
    </article>
  );
}
