const categories = ["all", "books", "electronics", "furniture", "cycle"];

export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`rounded-lg border px-4 py-2 text-sm transition

          ${
            value === category
              ? "border-orange-500 bg-orange-500 text-white"
              : "border-gray-300 bg-white hover:bg-gray-50"
          }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
