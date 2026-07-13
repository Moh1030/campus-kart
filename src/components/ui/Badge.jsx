import { clsx } from "clsx";
import Icon from "./Icon";

/**
 * Badge — Chip/tag/ribbon in various styles from Stitch.
 * @param {object} props
 * @param {string} props.children - Badge text
 * @param {"featured"|"urgent"|"verified"|"category"|"sold"|"condition"} [props.variant="category"]
 * @param {string} [props.icon] - Optional Material Symbols icon
 * @param {string} [props.className] - Additional CSS classes
 */
export default function Badge({
  children,
  variant = "category",
  icon,
  className = "",
}) {
  const variants = {
    featured:
      "bg-primary-container/90 backdrop-blur text-on-primary-container text-[12px] font-semibold px-[16px] py-1 rounded-full",
    urgent:
      "bg-white/90 backdrop-blur text-primary text-[12px] font-semibold px-[8px] py-1 rounded-full",
    verified:
      "bg-primary text-on-primary text-[12px] font-semibold px-[8px] py-1 rounded-lg inline-flex items-center gap-[4px]",
    category:
      "bg-primary-fixed text-primary text-[10px] font-bold uppercase tracking-tighter px-[8px] py-0.5 rounded-full",
    sold: "sold-ribbon",
    condition:
      "bg-tertiary-fixed text-on-tertiary-fixed-variant text-[12px] font-semibold px-[16px] py-1 rounded-full inline-flex items-center gap-1",
  };

  return (
    <span className={clsx(variants[variant], className)}>
      {icon && <Icon name={icon} size={14} filled={variant === "verified" || variant === "condition"} />}
      {children}
    </span>
  );
}
