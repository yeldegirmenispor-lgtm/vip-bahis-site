import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/blog", label: "Blog" },
  { to: "/bonus/vip-bahis-bonusu", label: "Bonuslar" },
  { to: "/inceleme/bet365-vip", label: "İncelemeler" },
  { to: "/karsilastirma/en-iyi-vip-bahis", label: "Karşılaştırma" },
  { to: "/yazarlar/kerem-sahin", label: "Yazarlar" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `transition-colors duration-200 font-medium ${
      isActive
        ? "text-vip-gold"
        : "text-vip-text hover:text-vip-gold-light"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-vip-dark/95 backdrop-blur-md border-b border-vip-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl" role="img" aria-label="diamond">
              💎
            </span>
            <span className="text-lg sm:text-xl font-bold text-vip-gold tracking-wide">
              VIP Bahis Rehberi
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClasses} end={link.to === "/"}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-vip-text hover:text-vip-gold transition-colors"
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile slide-in panel */}
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-vip-dark z-50 transform transition-transform duration-300 ease-in-out lg:hidden border-l border-vip-border ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-vip-border">
          <span className="text-lg font-bold text-vip-gold">Menü</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 text-vip-text hover:text-vip-gold transition-colors"
            aria-label="Menüyü kapat"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col p-4 gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg transition-colors duration-200 font-medium ${
                  isActive
                    ? "bg-vip-gold/10 text-vip-gold"
                    : "text-vip-text hover:bg-vip-card hover:text-vip-gold-light"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
