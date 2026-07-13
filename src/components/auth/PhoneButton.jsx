import { Smartphone } from "lucide-react";

export default function PhoneButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        mt-3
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
      <Smartphone size={18} />
      Continue with Phone
    </button>
  );
}
