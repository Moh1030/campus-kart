import { clsx } from "clsx";

/**
 * Button — Reusable button with variants matching Stitch design.
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {"primary"|"secondary"|"outline"|"ghost"} [props.variant="primary"]
 * @param {"sm"|"md"|"lg"} [props.size="md"]
 * @param {string} [props.className] - Additional CSS classes
 * @param {boolean} [props.disabled]
 * @param {function} [props.onClick]
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  onClick,
  ...rest
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-[8px] font-bold transition-all active:scale-95 duration-100 cursor-pointer";

  const variantClasses = {
    primary:
      "bg-primary-container text-on-primary-container hover:opacity-90",
    secondary:
      "bg-secondary-container text-on-secondary-container hover:opacity-90",
    outline:
      "border-2 border-outline-variant text-on-surface hover:bg-surface-container-low",
    ghost:
      "text-primary hover:bg-primary-fixed/30",
  };

  const sizeClasses = {
    sm: "px-[16px] py-[8px] rounded-xl text-[12px]",
    md: "px-[24px] py-[12px] rounded-xl text-[14px]",
    lg: "px-[32px] py-[16px] rounded-2xl text-[16px]",
  };

  return (
    <button
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}
