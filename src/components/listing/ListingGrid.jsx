import ListingCard from "./card/ListingCard";

import Loader from "../ui/Loader";
import EmptyState from "../ui/EmptyState";

export default function ListingGrid({ listings, loading }) {
  if (loading) {
    return <Loader />;
  }

  if (!listings.length) {
    return (
      <EmptyState
        icon="📦"
        title="No Listings Found"
        description="Try changing your search or filters."
      />
    );
  }

  return (
    <section
      className="
      grid
      grid-cols-1
      gap-6
      sm:grid-cols-2
      lg:grid-cols-3
      xl:grid-cols-4
      "
    >
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </section>
  );
}
