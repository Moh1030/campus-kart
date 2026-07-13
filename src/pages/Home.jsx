import { useState } from "react";

import Container from "../components/layout/Container";
import FilterBar from "../components/listing/filters/FilterBar";
import ListingGrid from "../components/listing/ListingGrid";
import ResultHeader from "../components/listing/filters/ResultHeader";

import useListings from "../hooks/useListings";
import useLocation from "../hooks/useLocation";
import useDebounce from "../hooks/useDebounce";
import useFilteredListings from "../hooks/useFilteredListings";

export default function Home() {
  const { listings, loading } = useListings();

  const {
    myLocation,
    nearbyOnly,
    radiusKm,
    locationError,
    findMyLocation,
    clearNearbyFilter,
    setRadiusKm,
  } = useLocation();

  const [filter, setFilter] = useState("all");
  const [rawSearch, setRawSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const searchTerm = useDebounce(rawSearch);

  const filteredListings = useFilteredListings({
    listings,
    filter,
    searchTerm,
    nearbyOnly,
    myLocation,
    radiusKm,
    sortBy,
  });

  return (
    <Container className="py-8">
      <ResultHeader total={filteredListings.length} />

      <FilterBar
        rawSearch={rawSearch}
        setRawSearch={setRawSearch}
        filter={filter}
        setFilter={setFilter}
        nearbyOnly={nearbyOnly}
        radiusKm={radiusKm}
        findMyLocation={findMyLocation}
        clearNearbyFilter={clearNearbyFilter}
        setRadiusKm={setRadiusKm}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {locationError && (
        <p className="mb-4 text-sm text-red-500">{locationError}</p>
      )}

      <ListingGrid listings={filteredListings} loading={loading} />
    </Container>
  );
}
