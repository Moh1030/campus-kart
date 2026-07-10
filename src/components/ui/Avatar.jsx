import clsx from "clsx";

export default function Avatar({ src, alt, size = "md" }) {
  const sizes = {
    sm: "h-8 w-8",

    md: "h-10 w-10",

    lg: "h-14 w-14",
  };

  return (
    <img
      src={src}
      alt={alt}
      className={clsx("rounded-full object-cover", sizes[size])}
    />
  );
}
