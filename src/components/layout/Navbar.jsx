import { useState } from "react";
import logo from "../../../public/fav.png";
import { CiShoppingCart } from "react-icons/ci";
import {
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink } from "react-router";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = (
    <>
      <NavLink to="home">Home</NavLink>
      <NavLink to="shop">Shop</NavLink>
      <NavLink to="contact">Contact</NavLink>
      <NavLink to="about">About</NavLink>
    </>
  );

  return (
    <header className="w-full shadow-sm">
      {/* TOP NAV */}
      <div className="bg-secondary text-secondary-content">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          {/* LEFT */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
            {/* logo section */}
            <div className="flex gap-1 items-center">
              <img src={logo} alt="logo" className="max-h-9" />
              <h1 className="text-xl font-bold text-white">Bag</h1>
            </div>
          </div>

          {/* CENTER MENU */}
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            {navItems}
          </nav>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <div>Login</div>
            <div>SignUp</div>
          </div>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="bg-secondary text-secondary-content">
        <div className="container mx-auto flex items-center gap-2 px-4 py-3 justify-center">
          <div></div>
          {/* SEARCH */}
          <div className="w-full max-w-2xl text-black">
            <div className="flex items-center bg-white overflow-hidden shadow-sm transition">
              {/* INPUT */}
              <input
                type="text"
                placeholder="Search for products..."
                className="flex-1 px-4 py-2 outline-none text-sm"
              />

              {/* BUTTON */}
              <button className="bg-primary px-5 py-3 text-white flex justify-center hover:bg-[#B71C1C] transition">
                <FaSearch size={16} />
              </button>
            </div>
          </div>
          <div className="ml-5">
            <button className="text-4xl"><CiShoppingCart/></button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col p-4 gap-3 text-sm">{navItems}</nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
