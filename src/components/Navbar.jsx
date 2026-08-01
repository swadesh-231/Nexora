import { Menu, Moon, ShoppingCart, Sun, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "Features", to: "/features" },
  { name: "Pricing", to: "/pricing" },
  { name: "Products", to: "/products" },
  { name: "Docs", to: "/docs" },
  { name: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();

  const currentPath = location.pathname + location.hash;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/80">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black dark:bg-white">
            <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
              <path
                d="M35 8 L16 35 h12 l-3 21 19-27 h-12 z"
                className="fill-white dark:fill-black"
              />
            </svg>
          </span>

          <span className="text-xl font-bold tracking-tight text-black dark:text-white">
            Nexora
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-gray-200 bg-gray-50/80 p-1 dark:border-white/10 dark:bg-white/5 md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.to}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  currentPath === link.to
                    ? "bg-white text-black shadow-sm dark:bg-white/15 dark:text-white dark:shadow-none"
                    : "text-gray-600 hover:text-black dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-1">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100 hover:text-black dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label={`Cart, ${totalItems} items`}
            className="relative rounded-lg p-2 text-gray-700 dark:text-gray-300 transition hover:bg-gray-100 dark:hover:bg-white/10 hover:text-black dark:hover:text-white"
          >
            <ShoppingCart size={22} />

            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-black dark:bg-white px-1 text-[11px] font-semibold text-white dark:text-black">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="rounded-lg p-2 transition hover:bg-gray-100 dark:hover:bg-white/10 md:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white dark:border-white/10 dark:bg-neutral-950 md:hidden">
          <ul className="space-y-1 p-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    currentPath === link.to
                      ? "bg-gray-100 text-black dark:bg-white/15 dark:text-white"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
