import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import NearbyFilter from "./NearbyFilter";
import SortDropdown from "./SortDropdown";

export default function FilterBar({
  rawSearch,
  setRawSearch,

  filter,
  setFilter,

  nearbyOnly,
  radiusKm,

  findMyLocation,
  clearNearbyFilter,
  setRadiusKm,

  sortBy,
  setSortBy,
}) {
  return (
    <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <SearchBar
        value={rawSearch}
        onChange={(e) => setRawSearch(e.target.value)}
      />

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <CategoryFilter value={filter} onChange={setFilter} />

        <div className="ml-auto flex flex-wrap items-center gap-3">
          <NearbyFilter
            nearbyOnly={nearbyOnly}
            radiusKm={radiusKm}
            onLocate={findMyLocation}
            onClear={clearNearbyFilter}
            onRadiusChange={setRadiusKm}
          />

          {!nearbyOnly && <SortDropdown value={sortBy} onChange={setSortBy} />}
        </div>
      </div>
    </section>
  );
}
