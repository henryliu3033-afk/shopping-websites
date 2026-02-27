import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../cart/cartProvider.jsx";
import SearchBar from "./search.jsx";
import CategoryMenu from "./categoriesMenu.jsx";

function NavBar() {
  const { items } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Desktop navbar */}
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-wide hover:opacity-80">
          SHOP
        </Link>

        {/* Desktop: category + search */}
        <div className="hidden md:flex items-center gap-7">
          <CategoryMenu />
          <SearchBar />
        </div>

        {/* Desktop: cart */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/cart" className="relative">
            購物車
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-4 text-xs bg-black text-white rounded-full px-1.5 py-0.5">
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile: cart + hamburger */}
        <div className="md:hidden flex items-center gap-4">
          <Link to="/cart" className="relative text-sm font-medium">
            購物車
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-4 text-xs bg-black text-white rounded-full px-1.5 py-0.5">
                {totalQuantity}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-1"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          <SearchBar />
          <CategoryMenu onClose={() => setMenuOpen(false)} />
        </div>
      )}
    </div>
  );
}

export default NavBar;
