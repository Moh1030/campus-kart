export default function Badge({ children, color = "orange" }) {
  const colors = {
    orange: "bg-orange-100 text-orange-700",

    green: "bg-green-100 text-green-700",

    blue: "bg-blue-100 text-blue-700",

    red: "bg-red-100 text-red-700",

    gray: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ${colors[color]}`}
    >
      {children}
    </span>
  );
}
