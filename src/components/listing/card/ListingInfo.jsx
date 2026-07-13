import Badge from "../../ui/Badge";
import PriceTag from "./PriceTag";

export default function ListingInfo({ title, category, price, originalPrice }) {
  return (
    <div className="space-y-3">
      <Badge color="orange">{category}</Badge>

      <h3
        className="
        line-clamp-2
        text-base
        font-semibold
        leading-6
        text-gray-900
        "
      >
        {title}
      </h3>

      <PriceTag price={price} originalPrice={originalPrice} />
    </div>
  );
}
