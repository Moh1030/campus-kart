import { Link } from "react-router-dom";

export default function AuthHeader({ title, subtitle }) {
  return (
    <div className="mb-8 text-center">
      <Link to="/" className="text-3xl font-bold text-orange-500">
        CampusKart
      </Link>

      <h1 className="mt-6 text-2xl font-bold text-gray-900">{title}</h1>

      <p className="mt-2 text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}
