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
      filtered = filtered.filter(
        (listing) => listing.category?.toLowerCase() === filter.toLowerCase(),
      );
    }

    // Search Filter
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();

      filtered = filtered.filter((listing) =>
        [
          listing.title,
          listing.description,
          listing.category,
          listing.hostelBlock,
          listing.sellerEmail,
        ]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query)),
      );
    }

    // Nearby Filter
    if (nearbyOnly && myLocation) {
      filtered = filtered
        .filter(
          (listing) =>
            listing.location && listing.location.lat && listing.location.lng,
        )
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

    // Sorting
    if (!nearbyOnly) {
      switch (sortBy) {
        case "low":
          filtered.sort((a, b) => a.price - b.price);
          break;

        case "high":
          filtered.sort((a, b) => b.price - a.price);
          break;

        case "oldest":
          filtered.sort(
            (a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0),
          );
          break;

        case "newest":
        default:
          filtered.sort(
            (a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0),
          );
      }
    }

    return filtered;
  }, [listings, filter, searchTerm, nearbyOnly, myLocation, radiusKm, sortBy]);
}
