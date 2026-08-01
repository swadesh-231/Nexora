import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "Features", to: "/#features" },
  { name: "Pricing", to: "/#pricing" },
  { name: "Products", to: "/products" },
  { name: "Docs", to: "/docs" },
  { name: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const currentPath = location.pathname + location.hash;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/70 backdrop-blur-xl">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black">
            <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
              <path d="M35 8 L16 35 h12 l-3 21 19-27 h-12 z" fill="#fff" />
            </svg>
          </span>

          <span className="text-xl font-bold tracking-tight text-black">
            Nexora
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-gray-200 bg-gray-50/80 p-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.to}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  currentPath === link.to
                    ? "bg-white text-black shadow-sm"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <button className="rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black">
            Login
          </button>

          <button className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:bg-gray-800">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="rounded-lg p-2 transition hover:bg-gray-100 md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <ul className="space-y-1 p-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    currentPath === link.to
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-2 border-t border-gray-200 p-4">
            <button className="rounded-full border border-gray-300 px-4 py-2.5 text-sm font-medium transition hover:bg-gray-50">
              Login
            </button>

            <button className="rounded-full bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
