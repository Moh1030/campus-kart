import { useState, useEffect } from "react";
import { db, auth } from "../config/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import imageCompression from "browser-image-compression";

const uploadToCloudinary = async (file) => {
  const options = {
    maxSizeMB: 0.5,
    maxWidthOrHeight: 1024,
    useWebWorker: true,
  };
  const compressedFile = await imageCompression(file, options);

  const formData = new FormData();
  formData.append("file", compressedFile);
  formData.append("upload_preset", "campuskart_unsigned");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/fgoitycp/image/upload`,
    { method: "POST", body: formData },
  );
  const data = await res.json();
  return data.secure_url;
};

// Reverse geocoding — coordinates se readable address nikalta hai (free, no API key)
const reverseGeocode = async (lat, lng) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
    );
    const data = await res.json();
    return data.display_name || "";
  } catch {
    return "";
  }
};

export default function CreateListing() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("books");
  const [type, setType] = useState("sell");
  const [condition, setCondition] = useState("used");
  const [description, setDescription] = useState("");
  const [hostelBlock, setHostelBlock] = useState("");
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  // Location states
  const [lat, setLat] = useState(null);
  const [lng, setLng] = useState(null);
  const [locationStatus, setLocationStatus] = useState("detecting"); // detecting | success | denied | unsupported

  const navigate = useNavigate();

  // Page load hote hi automatically location fetch karo (Zepto/Swiggy style)
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus("unsupported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const latitude = pos.coords.latitude;
        const longitude = pos.coords.longitude;
        setLat(latitude);
        setLng(longitude);
        setLocationStatus("success");

        // Address auto-detect karo aur Hostel Block field mein prefill karo
        const address = await reverseGeocode(latitude, longitude);
        if (address) {
          setHostelBlock(address.split(",").slice(0, 2).join(",")); // pehle 2 parts (jaise "Block A, IEM Kolkata")
        }
      },
      () => {
        setLocationStatus("denied");
      },
    );
  }, []);

  const retryLocation = () => {
    setLocationStatus("detecting");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setLat(pos.coords.latitude);
        setLng(pos.coords.longitude);
        setLocationStatus("success");
        const address = await reverseGeocode(
          pos.coords.latitude,
          pos.coords.longitude,
        );
        if (address) setHostelBlock(address.split(",").slice(0, 2).join(","));
      },
      () => setLocationStatus("denied"),
    );
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 4);
    setImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) {
      alert("Please login first!");
      return;
    }
    setUploading(true);

    try {
      const imageUrls = await Promise.all(
        images.map((img) => uploadToCloudinary(img)),
      );

      await addDoc(collection(db, "listings"), {
        title,
        price: Number(price),
        category,
        type,
        condition,
        description,
        hostelBlock,
        location: lat && lng ? { lat, lng } : null,
        imageUrls,
        imageUrl: imageUrls[0] || "",
        sellerId: auth.currentUser.uid,
        sellerEmail: auth.currentUser.email,
        sold: false,
        createdAt: serverTimestamp(),
      });

      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Something went wrong: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white max-w-xl mx-auto p-8 rounded-2xl shadow-md"
      >
        <h1 className="text-2xl font-bold mb-4 text-orange-600">
          Post an Item
        </h1>

        {/* Location Status Banner — Zepto/Swiggy style */}
        <div className="mb-6">
          {locationStatus === "detecting" && (
            <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
              <span className="animate-pulse">📍</span> Detecting your
              location...
            </div>
          )}
          {locationStatus === "success" && (
            <div className="flex items-center justify-between text-sm text-green-700 bg-green-50 p-3 rounded-lg">
              <span>📍 Location detected ✓</span>
              <button
                type="button"
                onClick={retryLocation}
                className="text-xs underline"
              >
                Change
              </button>
            </div>
          )}
          {locationStatus === "denied" && (
            <div className="flex items-center justify-between text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              <span>📍 Location access denied</span>
              <button
                type="button"
                onClick={retryLocation}
                className="text-xs underline"
              >
                Try Again
              </button>
            </div>
          )}
          {locationStatus === "unsupported" && (
            <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
              Location not supported on this device/browser
            </div>
          )}
        </div>

        <input
          type="text"
          placeholder="Item title"
          required
          className="w-full border p-3 rounded-lg mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description (condition details, why selling, etc.)"
          className="w-full border p-3 rounded-lg mb-4"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price (₹)"
          required
          className="w-full border p-3 rounded-lg mb-4"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <select
          className="w-full border p-3 rounded-lg mb-4"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="books">Books</option>
          <option value="electronics">Electronics</option>
          <option value="furniture">Furniture</option>
          <option value="cycle">Cycle</option>
        </select>

        <div className="flex gap-4 mb-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={type === "sell"}
              onChange={() => setType("sell")}
            />{" "}
            Sell
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={type === "rent"}
              onChange={() => setType("rent")}
            />{" "}
            Rent
          </label>
        </div>

        <label className="block text-sm font-medium text-gray-600 mb-2">
          Condition
        </label>
        <div className="flex gap-3 mb-4">
          {["new", "like new", "used"].map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setCondition(c)}
              className={`px-3 py-2 rounded-lg text-sm border capitalize ${
                condition === c
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-600"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <label className="block text-sm font-medium text-gray-600 mb-2">
          Location / Hostel Block
        </label>
        <input
          type="text"
          placeholder="e.g. Block A, or auto-detected address"
          required
          className="w-full border p-3 rounded-lg mb-4"
          value={hostelBlock}
          onChange={(e) => setHostelBlock(e.target.value)}
        />
        <p className="text-xs text-gray-400 -mt-3 mb-4">
          Auto-filled from your location. You can edit it if needed.
        </p>

        <label className="block text-sm font-medium text-gray-600 mb-2">
          Photos (up to 4)
        </label>
        <input
          type="file"
          accept="image/*"
          multiple
          className="w-full mb-2"
          onChange={handleImageChange}
        />
        {images.length > 0 && (
          <p className="text-xs text-gray-400 mb-4">
            {images.length} image(s) selected
          </p>
        )}

        <button
          disabled={uploading}
          className="w-full bg-orange-500 text-white p-3 rounded-lg font-semibold hover:bg-orange-600 disabled:opacity-50 mt-2"
        >
          {uploading ? "Posting..." : "Post Item"}
        </button>
      </form>
    </div>
  );
}
