import { useEffect, useState } from "react";
import { db, auth } from "../config/firebase";
import {
  collection,
  collectionGroup,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [unreadListingIds, setUnreadListingIds] = useState(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, "listings"),
      where("sellerId", "==", auth.currentUser.uid),
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setListings(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collectionGroup(db, "chats"),
      where("sellerId", "==", auth.currentUser.uid),
      where("unreadForSeller", "==", true),
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const ids = new Set(
        snapshot.docs.map((docSnap) => docSnap.ref.parent.parent.id),
      );
      setUnreadListingIds(ids);
    });

    return () => unsub();
  }, []);

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this listing?")) {
      await deleteDoc(doc(db, "listings", id));
    }
  };

  const toggleSold = async (e, id, currentStatus) => {
    e.preventDefault();
    e.stopPropagation();
    await updateDoc(doc(db, "listings", id), { sold: !currentStatus });
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
  };

  if (!auth.currentUser) {
    return (
      <p className="text-center mt-20 text-gray-400">
        Please login to see your listings.
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      <h1 className="text-2xl font-bold text-orange-600 mb-6">My Listings</h1>

      {listings.length === 0 && (
        <p className="text-gray-400">You haven't posted anything yet.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {listings.map((listing) => {
          const hasUnread = unreadListingIds.has(listing.id);
          return (
            <div
              key={listing.id}
              onClick={() => navigate(`/listing/${listing.id}`)}
              className="bg-white rounded-xl shadow-sm border overflow-hidden relative cursor-pointer hover:shadow-md transition"
            >
              {hasUnread && (
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full z-10 shadow">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  New message
                </div>
              )}
              <img
                src={
                  listing.imageUrls?.[0] ||
                  listing.imageUrl ||
                  "https://via.placeholder.com/300x200"
                }
                className={`w-full h-40 object-cover ${listing.sold ? "opacity-50" : ""}`}
                alt={listing.title}
              />
              <div className="p-3">
                <h3 className="font-semibold">{listing.title}</h3>
                <p className="text-orange-600 font-bold">₹{listing.price}</p>
                {listing.sold && (
                  <span className="text-xs bg-gray-800 text-white px-2 py-0.5 rounded-full">
                    SOLD
                  </span>
                )}

                <div className="flex gap-2 mt-3">
                  <Link
                    to={`/edit-item/${listing.id}`}
                    onClick={handleEditClick}
                    className="flex-1 text-center bg-blue-500 text-white text-sm py-1.5 rounded-lg"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={(e) => toggleSold(e, listing.id, listing.sold)}
                    className="flex-1 bg-gray-600 text-white text-sm py-1.5 rounded-lg"
                  >
                    {listing.sold ? "Mark Available" : "Mark Sold"}
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, listing.id)}
                    className="flex-1 bg-red-500 text-white text-sm py-1.5 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
