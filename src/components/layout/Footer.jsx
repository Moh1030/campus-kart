import Icon from "../ui/Icon";

const PLATFORM_LINKS = [
  { label: "About Us", href: "#" },
  { label: "Safety Tips", href: "#" },
  { label: "How it Works", href: "#" },
  { label: "Trust & Safety", href: "#" },
];

const LEGAL_LINKS = [
  { label: "Terms of Service", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Help Center", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

/**
 * Footer — Matches Stitch Desktop Home footer exactly.
 * 4-column layout: Brand | Platform | Legal | Get the App
 */
export default function Footer() {
  return (
    <footer className="w-full py-[32px] mt-[32px] bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-[48px] grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between gap-[24px]">
        {/* Brand */}
        <div className="max-w-xs space-y-[16px]">
          <h2
            className="font-bold text-on-surface text-[32px] leading-[40px] tracking-[-0.01em]"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            CampusKart
          </h2>
          <p className="text-[14px] leading-[20px] text-on-surface-variant">
            Empowering student communities through peer-to-peer commerce. Built
            by students, for students.
          </p>
          <div className="flex gap-[16px] text-on-surface-variant">
            <a href="#" className="hover:text-primary transition-colors">
              <Icon name="face_nod" />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Icon name="share" />
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              <Icon name="public" />
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 gap-[32px] lg:gap-32">
          {/* Platform */}
          <div className="space-y-[16px]">
            <h3 className="text-[12px] leading-[16px] font-semibold text-on-surface uppercase tracking-widest">
              Platform
            </h3>
            <ul className="space-y-[8px]">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] leading-[20px] text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-[16px]">
            <h3 className="text-[12px] leading-[16px] font-semibold text-on-surface uppercase tracking-widest">
              Legal
            </h3>
            <ul className="space-y-[8px]">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] leading-[20px] text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Get the App */}
        <div className="space-y-[16px]">
          <h3 className="text-[12px] leading-[16px] font-semibold text-on-surface uppercase tracking-widest">
            Get the App
          </h3>
          <div className="flex flex-col gap-[8px]">
            <button className="bg-on-surface text-surface flex items-center gap-[16px] px-[16px] py-2 rounded-xl hover:opacity-90 transition-all">
              <Icon name="phone_iphone" />
              <div className="text-left">
                <p className="text-[10px] uppercase">Download on</p>
                <p className="font-bold leading-tight">App Store</p>
              </div>
            </button>
            <button className="bg-on-surface text-surface flex items-center gap-[16px] px-[16px] py-2 rounded-xl hover:opacity-90 transition-all">
              <Icon name="ad_units" />
              <div className="text-left">
                <p className="text-[10px] uppercase">Get it on</p>
                <p className="font-bold leading-tight">Google Play</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-[1280px] mx-auto px-[48px] mt-[32px] pt-[24px] border-t border-surface-container-high text-center">
        <p className="text-[14px] leading-[20px] text-on-surface-variant">
          © 2024 CampusKart. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
