import placeholder from "../../../assets/images/placeholder.png";

export default function ListingImage({ image, title, sold, children }) {
  return (
    <div className="relative overflow-hidden">
      <img
        src={image || placeholder}
        alt={title}
        loading="lazy"
        className="
          aspect-[4/3]
          w-full
          object-cover
          transition-transform
          duration-300
          group-hover:scale-105
        "
      />

      {children}

      {sold && (
        <div className="absolute right-3 top-3 rounded-lg bg-red-600 px-3 py-1 text-xs font-medium text-white">
          SOLD
        </div>
      )}
    </div>
  );
}
