import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../ui/Icon";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Avatar from "../ui/Avatar";

const NAV_LINKS = [
  { label: "Textbooks", href: "/search?category=Textbooks" },
  { label: "Electronics", href: "/search?category=Electronics" },
  { label: "Dorm Decor", href: "/search?category=Dorm+Decor" },
  { label: "Fashion", href: "/search?category=Fashion" },
];

/**
 * Navbar — Sticky top navigation matching Stitch Desktop Home header.
 * Applies glass-nav effect on scroll, 80px height, max-w-[1280px].
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full sticky top-0 z-50 bg-surface transition-all duration-200 ${
        scrolled ? "glass-nav shadow-lg" : "shadow-md"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-[48px] flex items-center justify-between h-20">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-[32px]">
          <Link
            to="/"
            className="font-bold text-primary text-[40px] leading-[48px] tracking-[-0.02em]"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            CampusKart
          </Link>

          <nav className="hidden md:flex items-center gap-[24px]">
            {NAV_LINKS.map((link) => {
              const isActive =
                location.search?.includes(link.label) ||
                (link.label === "Textbooks" && location.pathname === "/");
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-[16px] leading-[24px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-primary border-b-2 border-primary font-bold pb-1"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Search + Actions */}
        <div className="flex items-center gap-[16px]">
          <div className="hidden lg:block w-64">
            <Input icon="search" placeholder="Search campus..." />
          </div>

          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
            <Icon name="notifications" />
          </button>

          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
            <Icon name="mail" />
          </button>

          <Link to="/create-listing">
            <Button variant="secondary" size="sm">
              Post Ad
            </Button>
          </Link>

          <Link to="/account">
            <Avatar
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIeF0ZlOHuLx3nPk1WGrDKyNpjIs4N4us8PskRG4SeQpPLk1SiQMSU1tGajZnHVxJc6uf8dlRgvyYIOzfne3mcuUR3vx0R0rj351lEa30RcEur3OO2VYYhaq-VzOk8oTbzZPwhXMZ3ESpPqse5UpEFQkzeds2Ied7F2E9HY9Sq4XUcVJILrcvPbgTBNOVQ3dXITahMY9EUkL06MooNnG7iE9WZVTxypypLsp8mWvznKIJQLSRuZmw8wTC-JJwWhzm94SmiJg9XIaQ"
              alt="Profile"
              bordered
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
