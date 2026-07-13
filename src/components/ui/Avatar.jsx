import { clsx } from "clsx";

/**
 * Avatar — User profile image with optional border and size.
 * @param {object} props
 * @param {string} [props.src] - Image URL
 * @param {string} [props.alt="User"]
 * @param {string} [props.initials] - Fallback initials when no image
 * @param {"sm"|"md"|"lg"|"xl"} [props.size="md"]
 * @param {string} [props.className]
 * @param {boolean} [props.bordered=false]
 */
export default function Avatar({
  src,
  alt = "User",
  initials,
  size = "md",
  className = "",
  bordered = false,
}) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-32 h-32",
  };

  const borderClasses = bordered
    ? "border-2 border-surface-container-highest"
    : "";

  if (src) {
    return (
      <div
        className={clsx(
          sizeClasses[size],
          "rounded-full overflow-hidden flex-shrink-0",
          borderClasses,
          className
        )}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  // Initials fallback
  return (
    <div
      className={clsx(
        sizeClasses[size],
        "rounded-full bg-secondary-fixed flex items-center justify-center text-[10px] font-bold text-on-secondary-fixed flex-shrink-0",
        borderClasses,
        className
      )}
    >
      {initials || "?"}
    </div>
  );
}
