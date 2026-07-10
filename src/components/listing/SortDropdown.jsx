export default function SortDropdown({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
      rounded-lg
      border
      border-gray-300
      bg-white
      px-4
      py-2
      text-sm
      outline-none
      focus:border-orange-500
      "
    >
      <option value="newest">Newest</option>

      <option value="low">Price Low → High</option>

      <option value="high">Price High → Low</option>
    </select>
  );
}
