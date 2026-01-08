import { Link } from "react-router-dom";
import { useCart } from "../../cart/cartProvider.jsx";
import SearchBar from "./search.jsx";
import CategoryMenu from "./categoriesMenu.jsx";

function NavBar() {
  const { items } = useCart();
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="text-xl font-extrabold tracking-wide hover:opacity-80"
        >
          SHOP
        </Link>
        <div className=" flex items-center gap-7">
          <CategoryMenu />
          <SearchBar />
        </div>
        <div className="flex items-center gap-6">
          <Link to="/cart">
            購物車
            {totalQuantity > 0 && (
              <span className=" absolute top-2 right-3 text-xs bg-black text-white rounded-full px-1">
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
