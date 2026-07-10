import { useEffect, useState } from "react";
import { subscribeListings } from "../services/listingService";

export default function useListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeListings((data) => {
      setListings(data);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return {
    listings,
    loading,
  };
}
