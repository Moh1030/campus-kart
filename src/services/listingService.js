import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

import { db } from "../config/firebase";

export function subscribeListings(callback) {
  const q = query(collection(db, "listings"), orderBy("createdAt", "desc"));

  return onSnapshot(q, (snapshot) => {
    callback(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })),
    );
  });
}
