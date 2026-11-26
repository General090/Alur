
import { useState } from "react";

export default function Navbar({ cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Music", href: "#music" },
    { name: "Video", href: "#video" },
    { name: "Shop", href: "#shop" },
    { name: "Merch", href: "#merch" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white text-black shadow-sm">

      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-5 lg:px-12">

        {/* LOGO */}
        <a
          href="/"
          className="shrink-0 text-xl font-black tracking-[0.15em] md:text-2xl"
        >
          YOUR BRAND
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest transition hover:text-gray-500"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#signup"
            className="border border-black px-5 py-3 text-xs font-bold uppercase tracking-widest transition hover:bg-black hover:text-white"
          >
            Sign Up
          </a>

        </div>

        {/* CART AND MOBILE MENU */}
        <div className="flex items-center gap-4">

          <button
            onClick={onCartClick}
            className="text-xs font-bold uppercase tracking-wider"
          >
            Cart ({cartCount})
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-sm font-bold uppercase lg:hidden"
          >
            {menuOpen ? "Close ✕" : "Menu ☰"}
          </button>

        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-8 lg:hidden">

          <div className="flex flex-col items-center gap-7">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#signup"
              onClick={() => setMenuOpen(false)}
              className="border border-black px-8 py-3 text-xs font-bold uppercase tracking-widest"
            >
              Sign Up
            </a>

          </div>
        </div>
      )}

    </header>
  );
}
