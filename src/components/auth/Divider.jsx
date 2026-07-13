export default function Divider({ text = "OR" }) {
  return (
    <div className="my-6 flex items-center">
      <div className="h-px flex-1 bg-gray-200" />

      <span className="px-4 text-xs font-medium uppercase text-gray-400">
        {text}
      </span>

      <div className="h-px flex-1 bg-gray-200" />
    </div>
  );
}
