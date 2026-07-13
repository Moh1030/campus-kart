import { Link } from "react-router-dom";
import { User, Heart, Package, Settings, LogOut } from "lucide-react";

export default function UserDropdown({ logout }) {
  return (
    <div
      className="
        absolute
        right-0
        top-14
        z-50
        w-60
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-2
        shadow-xl
      "
    >
      <Link
        to="/profile"
        className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
      >
        <User size={18} />
        Profile
      </Link>

      <Link
        to="/my-listings"
        className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
      >
        <Package size={18} />
        My Listings
      </Link>

      <Link
        to="/wishlist"
        className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
      >
        <Heart size={18} />
        Wishlist
      </Link>

      <Link
        to="/settings"
        className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
      >
        <Settings size={18} />
        Settings
      </Link>

      <button
        onClick={logout}
        className="
          mt-2
          flex
          w-full
          items-center
          gap-3
          rounded-xl
          px-4
          py-3
          text-red-500
          hover:bg-red-50
        "
      >
        <LogOut size={18} />
        Logout
      </button>
    </div>
  );
}
