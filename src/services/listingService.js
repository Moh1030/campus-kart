import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

import { db } from "../config/firebase";

export function subscribeListings(callback, onError) {
  const q = query(collection(db, "listings"), orderBy("createdAt", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const listings = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      callback(listings);
    },
    (error) => {
      console.error("Listing Listener Error:", error);

      if (onError) {
        onError(error);
      }
    },
  );
}
