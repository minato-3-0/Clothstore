import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { MagnifyingGlassIcon, ShoppingCartIcon, UserIcon } from "@heroicons/react/24/outline";
import DarkModeToggle from "./DarkModeToggle";
import { logout } from "../store/slices/authSlice";

export default function Navbar() {
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.quantity, 0));
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="container-page flex items-center justify-between py-3">
        <Link to="/" className="text-xl font-bold">ClothStore</Link>
        <nav className="hidden md:flex gap-6">
          <NavLink to="/shop" className={({ isActive }) => isActive ? "text-accent" : "hover:text-accent"}>Shop</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "text-accent" : "hover:text-accent"}>Dashboard</NavLink>
          <NavLink to="/admin" className={({ isActive }) => isActive ? "text-accent" : "hover:text-accent"}>Admin</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center border rounded-md px-3 py-1">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-500" />
            <input placeholder="Search" className="ml-2 bg-transparent focus:outline-none" />
          </div>
          <Link to="/cart" className="relative">
            <ShoppingCartIcon className="w-6 h-6" />
            {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-accent text-white rounded-full text-xs px-1">{cartCount}</span>}
          </Link>
          {user ? (
            <button className="btn-outline" onClick={() => { dispatch(logout()); navigate("/"); }}>Logout</button>
          ) : (
            <Link to="/login" className="btn-outline">
              <UserIcon className="w-5 h-5 mr-2" />Login
            </Link>
          )}
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
}