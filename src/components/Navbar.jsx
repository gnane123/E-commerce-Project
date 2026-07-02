import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-yellow-400">
            ShopEase
          </h1>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 text-sm md:text-lg items-center">

            <Link
              className="hover:text-yellow-400 transition"
              to="/"
            >
              Home
            </Link>

            <Link
              className="hover:text-yellow-400 transition"
              to="/products"
            >
              Products
            </Link>

            <Link
              className="hover:text-yellow-400 transition"
              to="/about"
            >
              About
            </Link>

            <Link
              className="hover:text-yellow-400 transition"
              to="/contact"
            >
              Contact
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="bg-gray-700 px-3 py-2 rounded-full hover:bg-gray-600 transition"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            {/* Cart */}
            <Link
              className="relative hover:text-yellow-400 transition"
              to="/cart"
            >
              Cart 🛒

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;