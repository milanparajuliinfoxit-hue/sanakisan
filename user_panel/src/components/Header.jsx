import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaPhone,
  FaFacebook,
  FaYoutube,
  FaTwitter,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaHome,
  FaInfoCircle,
  FaBullhorn,
  FaImages,
  FaTractor,
  FaLandmark,
  FaNewspaper,
  FaPhoneAlt,
} from "react-icons/fa";

const navItems = [
  { label: "Home", path: "/", icon: FaHome },
  { label: "About Us", path: "/about", icon: FaInfoCircle },
  { label: "Notice Board", path: "/notices", icon: FaBullhorn },
  { label: "Gallery", path: "/gallery", icon: FaImages },
  { label: "Dairy Industry", path: "/dairy", icon: FaTractor },
  { label: "Financial", path: "/financial", icon: FaLandmark },
  { label: "News / Blogs", path: "/blogs", icon: FaNewspaper },
  { label: "Contact Us", path: "/contact", icon: FaPhoneAlt },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
   
{/* Top Bar */}
<div className="relative z-50 bg-emerald-950 text-white">
  <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-4 py-2 sm:px-6 lg:px-8">

    {/* Contact */}
    <div className="flex items-center gap-5 text-xs">
      <a
        href="tel:+977-1-4000000"
        className="flex items-center gap-1.5 text-emerald-200/80 transition-colors duration-200 hover:text-white"
      >
        <FaPhone className="text-[10px] text-amber-400" />
        <span className="hidden sm:inline">+977-1-4000000</span>
      </a>

      <a
        href="mailto:info@sfacljalthal.com.np"
        className="hidden items-center gap-1.5 text-emerald-200/80 transition-colors duration-200 hover:text-white md:flex"
      >
        <FaEnvelope className="text-[10px] text-amber-400" />
        <span>info@sfacljalthal.com.np</span>
      </a>
    </div>

    {/* Social Media */}
    <div className="flex items-center gap-1.5">

      {/* Facebook */}
      <a
        href="https://www.facebook.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className="group flex h-7 w-7 items-center justify-center rounded-full text-emerald-300/70 transition-all duration-200 hover:scale-110 hover:bg-[#1877F2] hover:text-white"
      >
        <FaFacebook className="text-xs transition-transform duration-200 group-hover:scale-110" />
      </a>

      {/* YouTube */}
      <a
        href="https://www.youtube.com"
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        className="group flex h-7 w-7 items-center justify-center rounded-full text-emerald-300/70 transition-all duration-200 hover:scale-110 hover:bg-[#FF0000] hover:text-white"
      >
        <FaYoutube className="text-xs transition-transform duration-200 group-hover:scale-110" />
      </a>

      {/* Twitter */}
      <a
        href="https://www.twitter.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Twitter"
        className="group flex h-7 w-7 items-center justify-center rounded-full text-emerald-300/70 transition-all duration-200 hover:scale-110 hover:bg-[#1DA1F2] hover:text-white"
      >
        <FaTwitter className="text-xs transition-transform duration-200 group-hover:scale-110" />
      </a>

    </div>
  </div>
</div>


      {/* Main header: logo + nav combined */}
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-[0_8px_32px_rgba(15,23,42,0.06)] backdrop-blur-xl"
            : "bg-white shadow-sm"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="group flex flex-shrink-0 items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-200 bg-gradient-to-br from-white to-amber-50 shadow-sm transition-shadow duration-300 group-hover:shadow-md">
              <img
                src="/assets/jalthal.png"
                alt="Jalthal Logo"
                className="h-8 w-8 object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-bold leading-tight text-emerald-900 sm:text-base">
                साना किसान कृषि सहकारी संस्था लि.
              </div>
              <div className="text-xs text-emerald-600">
                Sana Kisan Agro Cooperative Ltd.
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center lg:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group/link relative flex items-center gap-0.5 whitespace-nowrap px-1 py-2 text-[11px] font-semibold no-underline transition-colors duration-200 xl:gap-1.5 xl:px-2 xl:text-[12px] 2xl:gap-1.5 2xl:px-3 2xl:text-sm ${
                    isActive
                      ? "text-emerald-800"
                      : "text-slate-600 hover:text-emerald-700"
                  }`}
                >
                  <Icon
                    className={`text-[10px] transition-colors duration-200 xl:text-[11px] 2xl:text-[13px] ${
                      isActive
                        ? "text-amber-500"
                        : "text-emerald-400 group-hover/link:text-amber-500"
                    }`}
                  />
                  {item.label}
                  <span
                    className={`absolute inset-x-1 -bottom-0.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-emerald-600 to-amber-400 transition-transform duration-300 xl:inset-x-2 2xl:inset-x-3 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover/link:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <FaTimes size={15} /> : <FaBars size={15} />}
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden border-t border-slate-100 transition-all duration-300 ease-in-out lg:hidden ${
            mobileOpen ? "max-h-[720px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white">
            <div className="flex flex-col py-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-emerald-50 font-semibold text-emerald-700"
                        : "text-slate-700 hover:bg-emerald-50/60 hover:text-emerald-700"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                        isActive
                          ? "bg-emerald-900 text-amber-300"
                          : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      <Icon className="text-xs" />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Mobile footer: contact + social */}
            <div className="flex flex-col gap-3 border-t border-emerald-50 bg-emerald-50/40 px-6 py-4">
              <a
                href="tel:+977-1-4000000"
                className="flex items-center gap-2 text-sm font-medium text-emerald-800"
              >
                <FaPhone className="text-[11px] text-amber-500" />
                +977-1-4000000
              </a>
              <a
                href="mailto:info@sfacljalthal.com.np"
                className="flex items-center gap-2 text-sm font-medium text-emerald-800"
              >
                <FaEnvelope className="text-[11px] text-amber-500" />
                info@sfacljalthal.com.np
              </a>
              <div className="mt-1 flex items-center gap-3">
                {[
                  { href: "https://www.facebook.com", Icon: FaFacebook },
                  { href: "https://www.youtube.com", Icon: FaYoutube },
                  { href: "https://www.twitter.com", Icon: FaTwitter },
                ].map(({ href, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-emerald-600 shadow-sm transition-colors duration-200 hover:text-amber-500"
                    aria-label="Social link"
                  >
                    <Icon className="text-xs" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}