import { clsx } from "clsx";

/**
 * SkeletonLoader — Pulse-animated placeholder matching Stitch skeleton pattern.
 * @param {object} props
 * @param {"card"|"text"|"avatar"|"image"} [props.variant="text"]
 * @param {string} [props.className] - Additional CSS classes
 */
export default function SkeletonLoader({ variant = "text", className = "" }) {
  const variants = {
    text: "h-4 bg-surface-container-highest rounded w-3/4",
    avatar: "w-10 h-10 bg-surface-container-highest rounded-full",
    image: "aspect-[4/3] bg-surface-container-highest rounded-lg",
    card: (
      <div className="tactile-card rounded-xl p-[16px] space-y-[16px] animate-pulse">
        <div className="aspect-[4/3] bg-surface-container-highest rounded-lg" />
        <div className="h-6 bg-surface-container-highest rounded w-3/4" />
        <div className="h-4 bg-surface-container-highest rounded w-1/2" />
        <div className="flex justify-between">
          <div className="w-20 h-6 bg-surface-container-highest rounded" />
          <div className="w-12 h-6 bg-surface-container-highest rounded" />
        </div>
      </div>
    ),
  };

  if (variant === "card") {
    return <div className={className}>{variants.card}</div>;
  }

  return (
    <div className={clsx("animate-pulse", variants[variant], className)} />
  );
}
