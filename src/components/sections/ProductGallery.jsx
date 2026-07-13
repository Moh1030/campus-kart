import { useState } from "react";
import Icon from "../ui/Icon";

const PRODUCT_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuACmrkKvZtCtZ07x3r9X31_1UzbkDrxX8WrpMp74AnGO-knkOXE_Cl1F17J4VvcPxQ8hX1Mel8WoQNLgrGdS7jB1FzQfDCUBAHKFNQRGs5lWL1N-4cz2l-U9kyJNqj-UeEZLB5FYWiTLxcdDnwSYBVxxoRlJ3eh32U21RYC3Qt1Vr6D1ToLxjfMjq-JZoJ7vNnVMAG90jlGHTycHYk6f_EYD8XTbqLc1sS-YReSR-yVZ9yBKhvqwhGzQG0SKmnRsfgD4gzIoHIbXvE",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBcU3j3C-wMZTL9aP1ZRnoh1stTgC86pqWo771HiYsnujXS8AUE77Mzt4TPJRrk3Evs2GY6Xs8n0jtlK9cHAUtT5zXC0VLG2oNQeXtj83FYZYaNOMzwfMU5W5T7WCYkXvmTrWnJH1YgS_GCwtxvero_EkchBlbcNZCgqFUXsOyn4XpucpIRlfcHUFF3ENvAFgC-zNae3JO_wQXx3tHxvQnbQXlc5PCWP5YEMdowg8AFj3tLc8AdlSs3SfYiYWAGuGslm43ozAQ-Wig",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBymBCn7foWfxE2zfHmAFQBwuSpK5kZQofZS4XiaoWSrfBJDFMCQlA9CWsRa2TjTU8lSfu1iL15Ce7yTjlVvphMEf3ZIx7DWU3XTaU5ThHBC2PLbPZ1cXx0vmUsnxUUW1hHG_iWnGYDAA77FDywiHbYwM0qOpI-vv966hkReuaB9ZJ8iYTEwbOMNwzY4C7M41Gz0Qx6bmE6zGgJMosurfCNsNE-BH6SK_lEAoJSHX1F7jeghmF8UFRJI8ysfqkhmhWsSRX1aldRB9k",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB3ID1KI6oNa05Y6BydJ-cDYhN4tV6WUuJ4N_HbiF_buGffWxkfaHd7H2DuY4VT9KsnVr2EaoMMd-Bas51b1Z4hgIF0xj84Yr7q-NuJQUpj9j4SG2XHZAEW8Ngau0Z9zURgzcGcq-uA9N-HSDlZYAvtdcIkW3gCCR_qdHai5-whSXbu2FBV8epBcxTfBYudyC8N6n9W0c6jK-i1IcouU5aP-dLAvSVpeVfDsW-q9oS0MZUzmZ6uuu-ZTZdWB6_L9D0oOGzjG37nfkY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAlDO6OgDrK3FnwBp5ClS0ZE7bE1eS-i1ngqXb7Gsf70ExUDaJYA6JRIfevcuIg_F0t2RKCzmQyE38WEKGgHVE_8xGlTyWi2hBdbPZReSuiqWLQIosNu5enxMTG8VBqmRI83SCnhzI4y-VejwoBqUDSe6AreBmg6RJWCL6g5sOvASrePuGBJYSq6DydDRWoF7R8RIDbVtcyYya6LO685vKgboZ4osBYiJmP15wlcY1-MOgTVGi__QVlVv4MGF6rrBtfX6ANGCSDWpI",
];

/**
 * ProductGallery — Image gallery from Stitch Product Detail page.
 * Main image with hover zoom + thumbnail strip with click-to-swap.
 */
export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgOpacity, setImgOpacity] = useState(1);

  const handleThumbClick = (idx) => {
    setImgOpacity(0.5);
    setActiveIndex(idx);
    setTimeout(() => setImgOpacity(1), 100);
  };

  return (
    <div className="flex flex-col gap-[16px]">
      {/* Main Image */}
      <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-md bg-white group relative">
        <img
          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
          src={PRODUCT_IMAGES[activeIndex]}
          alt="Product main view"
          style={{ opacity: imgOpacity, transition: "opacity 0.15s ease" }}
        />
        <button className="absolute top-[16px] right-[16px] bg-white/80 backdrop-blur-md p-[16px] rounded-full shadow-lg hover:scale-110 transition-all text-error">
          <Icon name="favorite" filled />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-[16px] overflow-x-auto pb-2 custom-scrollbar">
        {PRODUCT_IMAGES.map((img, idx) => (
          <button
            key={idx}
            className={`min-w-[100px] h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
              idx === activeIndex
                ? "border-primary ring-2 ring-primary/20"
                : "border-transparent hover:border-outline-variant"
            }`}
            onClick={() => handleThumbClick(idx)}
          >
            <img className="w-full h-full object-cover" src={img} alt={`Thumbnail ${idx + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
