import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";

function Navbar({searchText,setSearchText}) {
  const { cartCount } = useContext(CartContext);

  return (
    <nav className="w-full border-b bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        <Link to="/" className="text-2xl font-extrabold tracking-wide">
          LuckyShop
        </Link>

        <div className="hidden md:flex flex-1 justify-center px-6">
          <input
            type="text"
            placeholder="Search products"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full max-w-md border px-4 py-2 rounded-full text-sm
            focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
        </div>

        <div className="flex items-center gap-6">
          <Link to="/cart" className="relative flex items-center gap-1">
            <FiShoppingCart size={22} />

            <span className="hidden md:inline font-medium">
              Cart
            </span>

            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-3 bg-red-500 text-white
                text-[11px] px-1.5 rounded-full leading-none"
              >
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/account" className="hidden md:inline font-medium">
            My Account
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
