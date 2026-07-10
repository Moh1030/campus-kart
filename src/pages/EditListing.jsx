import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../config/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const snap = await getDoc(doc(db, "listings", id));
      if (snap.exists()) {
        setTitle(snap.data().title);
        setPrice(snap.data().price);
        setDescription(snap.data().description || "");
      }
      setLoading(false);
    };
    fetch();
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    await updateDoc(doc(db, "listings", id), {
      title,
      price: Number(price),
      description,
    });
    navigate("/my-listings");
  };

  if (loading) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      <form
        onSubmit={handleSave}
        className="bg-white max-w-xl mx-auto p-8 rounded-2xl shadow-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-orange-600">Edit Item</h1>
        <input
          className="w-full border p-3 rounded-lg mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full border p-3 rounded-lg mb-4"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <textarea
          className="w-full border p-3 rounded-lg mb-4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className="w-full bg-orange-500 text-white p-3 rounded-lg font-semibold">
          Save Changes
        </button>
      </form>
    </div>
  );
}
