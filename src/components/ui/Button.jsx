import clsx from "clsx";

export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-orange-500 text-white hover:bg-orange-600 border border-orange-500",

    secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",

    danger: "bg-red-500 text-white hover:bg-red-600 border border-red-500",

    ghost:
      "bg-transparent text-gray-700 hover:bg-gray-100 border border-transparent",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm",

    md: "px-4 py-2.5 text-sm",

    lg: "px-5 py-3 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-300 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
