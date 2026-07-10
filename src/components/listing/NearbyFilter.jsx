export default function NearbyFilter({
  nearbyOnly,
  radiusKm,
  onLocate,
  onClear,
  onRadiusChange,
}) {
  if (!nearbyOnly) {
    return (
      <button
        onClick={onLocate}
        className="
        rounded-lg
        border
        bg-white
        px-4
        py-2
        text-sm
        hover:bg-gray-50
        "
      >
        📍 Nearby
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onClear}
        className="
        rounded-lg
        bg-orange-500
        px-4
        py-2
        text-white
        "
      >
        Nearby ✓
      </button>

      <select
        value={radiusKm}
        onChange={(e) => onRadiusChange(Number(e.target.value))}
        className="
        rounded-lg
        border
        px-3
        py-2
        "
      >
        <option value={0.2}>200m</option>
        <option value={0.5}>500m</option>
        <option value={1}>1km</option>
        <option value={2}>2km</option>
        <option value={5}>5km</option>
      </select>
    </div>
  );
}
