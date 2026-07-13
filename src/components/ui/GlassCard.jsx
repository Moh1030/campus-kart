import { clsx } from "clsx";

/**
 * GlassCard — Glassmorphic container with configurable blur and opacity.
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className] - Additional CSS classes
 * @param {"nav"|"card"|"effect"} [props.variant="card"] - Glass style variant
 */
export default function GlassCard({ children, className = "", variant = "card" }) {
  const variantClasses = {
    nav: "glass-nav",
    card: "glass-card",
    effect: "glass-effect",
  };

  return (
    <div className={clsx(variantClasses[variant], className)}>
      {children}
    </div>
  );
}
