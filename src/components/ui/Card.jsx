import clsx from "clsx";

export default function Card({
  children,
  className,
  hover = true,
  padding = true,
}) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-gray-200 bg-white shadow-sm",
        hover &&
          "transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
        padding && "p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
