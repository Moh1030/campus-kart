import { NavLink } from "react-router-dom";

const links = [
  {
    label: "Browse",
    path: "/",
  },
  {
    label: "My Listings",
    path: "/my-listings",
  },
  {
    label: "Sell",
    path: "/create-listing",
  },
];

export default function NavLinks() {
  return (
    <nav className="hidden items-center gap-2 md:flex">
      {links.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm transition ${
              isActive
                ? "bg-orange-100 text-orange-600"
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
