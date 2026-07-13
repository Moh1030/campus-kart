import { FcGoogle } from "react-icons/fc";

export default function GoogleButton({ onClick, loading = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="
        flex
        w-full
        items-center
        justify-center
        gap-3
        rounded-xl
        border
        border-gray-300
        bg-white
        px-4
        py-3
        font-medium
        transition
        hover:bg-gray-50
      "
    >
      <FcGoogle size={20} />
      Continue with Google
    </button>
  );
}
