import { useEffect, useState } from "react";
import logo from "../../../public/fav.png";
import { CiShoppingCart } from "react-icons/ci";
import { FaSearch, FaBars } from "react-icons/fa";
import { NavLink } from "react-router";
import Sidebar from "../layout/Sidebar";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="drawer">
      {/* Drawer Toggle */}
      <input id="mobile-drawer" type="checkbox" className="drawer-toggle" />

      {/* MAIN CONTENT */}
      <div className="drawer-content">
        <header className="w-full shadow-md space-y-3 py-3 bg-secondary text-secondary-content">
          
          {/* ✅ TOP NAV (FIXED ONLY THIS PART) */}
          <div
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
            ${
              scrolled
                ? "backdrop-blur-md bg-white/70 shadow-md border-b border-white/20 text-black"
                : "bg-secondary text-secondary-content"
            }`}
          >
            <div className="container mx-auto flex items-center justify-between px-2 md:px-4 py-3">
              
              {/* LEFT */}
              <div className="flex items-center gap-3">
                <label
                  htmlFor="mobile-drawer"
                  className="lg:hidden text-xl cursor-pointer"
                >
                  <FaBars />
                </label>

                {/* logo */}
                <div className="flex gap-1 items-center">
                  <img src={logo} alt="logo" className="max-h-9" />
                  <h1 className="text-xl font-bold">Bag</h1>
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
                <button className="text-3xl md:text-4xl">
                  <CiShoppingCart />
                </button>
              </div>
            </div>
          </div>

          {/* ✅ PUSH CONTENT DOWN (IMPORTANT) */}
          <div className="pt-12 md:pt-15">
            
            {/* SEARCH BAR */}
            <div className="container mx-auto flex items-center gap-2 px-2 md:px-4 justify-center">
              <div className="w-full max-w-2xl text-black">
                <div className="flex items-center bg-white overflow-hidden shadow-sm">
                  <input
                    type="text"
                    placeholder="Search for products..."
                    className="flex-1 px-4 py-1 md:py-2 outline-none text-sm"
                  />
                  <button className="bg-primary px-5 py-2 md:py-3 text-white">
                    <FaSearch size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* MOBILE MENU */}
            <nav className="flex md:hidden gap-6 text-sm font-medium px-2 pt-2">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/shop">Shop</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </nav>
          </div>
        </header>
      </div>

      {/* DRAWER CONTENT */}
      <div className="drawer-side z-50">
        <label htmlFor="mobile-drawer" className="drawer-overlay"></label>

        <div className="w-80 min-h-full bg-base-100 p-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default Navbar;