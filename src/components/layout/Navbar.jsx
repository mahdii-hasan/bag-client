import logo from "../../../public/fav.png";
import { CiShoppingCart } from "react-icons/ci";
import { FaSearch, FaBars } from "react-icons/fa";
import { NavLink } from "react-router";
import Sidebar from "../layout/Sidebar";

const Navbar = () => {
  return (
    <div className="drawer">
      {/* Drawer Toggle */}
      <input id="mobile-drawer" type="checkbox" className="drawer-toggle" />

      {/* MAIN CONTENT */}
      <div className="drawer-content">
        <header className="w-full shadow-md space-y-3 py-3 bg-secondary text-secondary-content">
          {/* TOP NAV */}
          <div className="container mx-auto flex items-center justify-between px-2 md:px-4">
            {/* LEFT */}
            <div className="flex items-center gap-3">
              {/* Drawer Button (mobile only) */}
              <label
                htmlFor="mobile-drawer"
                className="lg:hidden text-xl cursor-pointer"
              >
                <FaBars />
              </label>

              {/* logo */}
              <div className="flex gap-1 items-center">
                <img src={logo} alt="logo" className="max-h-9" />
                <h1 className="text-xl font-bold text-white">Bag</h1>
              </div>
            </div>

            {/* desktop MENU */}
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/shop">Shop</NavLink>
              <NavLink to="/contact">Contact</NavLink>
              <NavLink to="/about">About</NavLink>
            </nav>

            {/* RIGHT */}
            <div className="flex items-center gap-3 text-sm">
              <div>Login</div>
              <div>SignUp</div>

              {/* cart for sm device*/}
              <button className="text-3xl md:hidden flex">
                <CiShoppingCart />
              </button>
            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="container mx-auto flex items-center gap-2 px-2 md:px-4 justify-center">
            <div className="w-full max-w-2xl text-black">
              <div className="flex items-center bg-white overflow-hidden shadow-sm">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="flex-1 px-4 py-2 outline-none text-sm"
                />
                <button className="bg-primary px-5 py-3 text-white">
                  <FaSearch size={16} />
                </button>
              </div>
            </div>
            <button className="text-4xl md:flex hidden">
              <CiShoppingCart />
            </button>
          </div>
          <nav className="flex md:hidden gap-6 text-sm font-medium px-2">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </header>
      </div>

      {/* DRAWER CONTENT */}
      <div className="drawer-side z-50">
        <label htmlFor="mobile-drawer" className="drawer-overlay"></label>

        <div className="w-80 min-h-full bg-base-100 p-4">
          {/* Close button optional */}
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
