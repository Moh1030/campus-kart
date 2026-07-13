import { formatPrice } from "../../../utils/formatPrice";

export default function PriceTag({ price, originalPrice }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-2xl font-bold text-orange-600">
        {formatPrice(price)}
      </span>

      {originalPrice > price && (
        <span className="text-sm text-gray-400 line-through">
          {formatPrice(originalPrice)}
        </span>
      )}
    </div>
  );
}
