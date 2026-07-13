import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toggleFavorite } from "../../features/listingsSlice";
import Icon from "../ui/Icon";
import Badge from "../ui/Badge";
import Avatar from "../ui/Avatar";

/**
 * ProductCard — Reusable product card matching Stitch trending/search layouts.
 * @param {object} props
 * @param {object} props.listing - Listing data
 * @param {"trending"|"search"|"account"} [props.variant="trending"]
 * @param {string} [props.className]
 */
export default function ProductCard({ listing, variant = "trending", className = "" }) {
  const dispatch = useDispatch();
  const [localFav, setLocalFav] = useState(listing.isFavorite || false);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setLocalFav(!localFav);
    if (listing.id) dispatch(toggleFavorite(listing.id));
  };

  if (variant === "account") {
    return (
      <div className={`bg-white rounded-xl overflow-hidden listing-card-shadow group border border-transparent hover:border-primary-fixed transition-all ${className}`}>
        <div className="relative aspect-square">
          <img
            className="w-full h-full object-cover"
            src={listing.image}
            alt={listing.title}
          />
          {listing.views != null && (
            <div className="absolute top-[8px] left-[8px] bg-white/90 backdrop-blur px-[8px] py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Icon name="visibility" size={16} className="text-primary" />
              <span className="text-[14px] leading-[20px] font-semibold text-[12px]">{listing.views}</span>
            </div>
          )}
        </div>
        <div className="p-[16px]">
          <h3 className="font-semibold text-[20px] leading-[28px] truncate">{listing.title}</h3>
          <div className="flex items-center justify-between mt-[8px]">
            <span className="text-primary font-bold text-[20px] leading-[24px]">
              {listing.currency}{listing.price.toLocaleString()}
            </span>
            <Badge variant="category">{listing.category}</Badge>
          </div>
          <div className="mt-[24px] flex gap-[8px]">
            <button className="flex-1 bg-surface-container-high text-on-surface font-bold py-[8px] rounded-lg hover:bg-surface-variant transition-all">
              Edit
            </button>
            <button className="p-[8px] text-error hover:bg-error-container/20 rounded-lg transition-all border border-error/10">
              <Icon name="delete" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "search") {
    return (
      <article className={`tactile-card rounded-xl overflow-hidden flex flex-col h-full group ${listing.isVerified ? "border-2 border-primary-fixed" : ""} ${className}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            src={listing.image}
            alt={listing.title}
          />
          {/* Top badges */}
          <div className="absolute top-[8px] right-[8px] flex gap-[4px]">
            {listing.badge === "Urgent" && (
              <Badge variant="urgent">{listing.badge}</Badge>
            )}
          </div>
          {listing.badge === "Verified Seller" && (
            <div className="absolute top-[8px] left-[8px]">
              <Badge variant="verified" icon="verified">
                Verified Seller
              </Badge>
            </div>
          )}
          {/* Favorite button */}
          <button
            className="absolute bottom-[8px] right-[8px] w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-primary hover:text-white transition-all"
            onClick={handleFavorite}
          >
            <Icon name="favorite" filled={localFav} size={20} />
          </button>
        </div>
        <div className="p-[16px] flex flex-col flex-1">
          <div className="flex justify-between items-start mb-[4px]">
            <h3 className="font-semibold text-[20px] leading-[28px] text-on-surface leading-tight hover:text-primary cursor-pointer">
              {listing.title}
            </h3>
            <p className="font-bold text-[20px] leading-[24px] text-primary">
              {listing.currency}{listing.price}
            </p>
          </div>
          <div className="flex items-center gap-[4px] text-on-surface-variant text-[14px] leading-[20px] mb-[16px]">
            <Icon name="location_on" size={16} />
            <span>{listing.location}</span>
          </div>
          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center gap-[4px]">
              <Avatar
                src={listing.sellerAvatar}
                initials={listing.sellerInitials}
                size="sm"
              />
              <span className="text-[12px] leading-[16px] font-semibold">{listing.sellerName}</span>
            </div>
            <span className="text-[12px] leading-[16px] font-semibold text-outline">{listing.timeAgo}</span>
          </div>
        </div>
      </article>
    );
  }

  // Default: trending variant
  return (
    <Link to={`/product/${listing.id}`} className={`block ${className}`}>
      <div className="group bg-surface rounded-3xl overflow-hidden soft-layer-shadow hover-lift">
        <div className="relative aspect-square overflow-hidden">
          <img
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            src={listing.image}
            alt={listing.title}
          />
          {/* Favorite button */}
          <button
            className={`absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full transition-colors ${
              localFav ? "text-error" : "text-on-surface-variant hover:text-error"
            }`}
            onClick={handleFavorite}
          >
            <Icon name="favorite" filled={localFav} />
          </button>
          {/* Badge */}
          {listing.isFeatured && (
            <div className="absolute bottom-4 left-4">
              <Badge variant="featured">Featured</Badge>
            </div>
          )}
        </div>
        <div className="p-[24px] space-y-[8px]">
          <h3 className="font-semibold text-[20px] leading-[28px] text-on-surface line-clamp-1">
            {listing.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="font-bold text-[20px] leading-[24px] text-primary">
              {listing.currency}{listing.price}
            </span>
            <span className="text-on-surface-variant text-[14px] leading-[20px] flex items-center gap-[4px]">
              <Icon name="location_on" size={16} />
              {listing.distance}
            </span>
          </div>
          <div className="pt-[8px] border-t border-surface-container-highest flex items-center gap-[8px]">
            <Avatar src={listing.sellerAvatar} size="sm" />
            <span className="text-[14px] leading-[20px] text-on-surface-variant">
              {listing.sellerName} • {listing.sellerDept}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
