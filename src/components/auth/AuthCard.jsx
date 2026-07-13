export default function AuthCard({ children }) {
  return (
    <div
      className="
        w-full
        max-w-md
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-8
        shadow-lg
      "
    >
      {children}
    </div>
  );
}
