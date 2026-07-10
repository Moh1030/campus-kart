import { useMemo } from "react";
import { getDistance } from "../utils/distance";

export default function useFilteredListings({
  listings,
  filter,
  searchTerm,
  nearbyOnly,
  myLocation,
  radiusKm,
  sortBy,
}) {
  return useMemo(() => {
    let filtered = [...listings];

    // Category Filter
    if (filter !== "all") {
      filtered = filtered.filter((listing) => listing.category === filter);
    }

    // Search Filter
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();

      filtered = filtered.filter(
        (listing) =>
          listing.title?.toLowerCase().includes(query) ||
          listing.hostelBlock?.toLowerCase().includes(query),
      );
    }

    // Nearby Filter
    if (nearbyOnly && myLocation) {
      filtered = filtered
        .filter((listing) => listing.location)
        .map((listing) => ({
          ...listing,
          distance: getDistance(
            myLocation.lat,
            myLocation.lng,
            listing.location.lat,
            listing.location.lng,
          ),
        }))
        .filter((listing) => listing.distance <= radiusKm)
        .sort((a, b) => a.distance - b.distance);
    }

    // Price Sorting
    if (!nearbyOnly) {
      switch (sortBy) {
        case "low":
          filtered.sort((a, b) => a.price - b.price);
          break;

        case "high":
          filtered.sort((a, b) => b.price - a.price);
          break;

        default:
          break;
      }
    }

    return filtered;
  }, [listings, filter, searchTerm, nearbyOnly, myLocation, radiusKm, sortBy]);
}
