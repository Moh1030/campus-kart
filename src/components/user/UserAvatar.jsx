export default function UserAvatar({ user, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        h-11
        w-11
        overflow-hidden
        rounded-full
        border-2
        border-orange-500
        transition
        hover:scale-105
      "
    >
      <img
        src={
          user.photoURL ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            user.displayName || "User",
          )}&background=f97316&color=fff`
        }
        alt="User"
        className="h-full w-full object-cover"
      />
    </button>
  );
}
