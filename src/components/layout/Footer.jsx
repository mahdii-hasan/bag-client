import { Link } from "react-router";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import logo from "../../../public/fav.png";
import Button from "../ui/Button";

const Footer = () => {
  
  return (
    
      <footer className="bg-gray-900 text-gray-300 pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div>
            <div className="flex gap-1 items-center pb-2">
              <img src={logo} alt="logo" className="max-h-9" />
              <h1 className="text-xl font-bold">Bag</h1>
            </div>
            <p className="text-gray-400 text-sm">
              Your one-stop destination for all the latest products. Quality,
              style, and convenience — all in one place.
            </p>
            <div className="flex mt-4 space-x-3">
              <a
                href="#"
                className="p-2 bg-gray-700 hover:bg-primary transition rounded-full text-white"
              >
                <FaFacebookF size={16} />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-700 hover:bg-primary transition rounded-full text-white"
              >
                <FaTwitter size={16} />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-700 hover:bg-primary transition rounded-full text-white"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-700 hover:bg-primary transition rounded-full text-white"
              >
                <FaLinkedinIn size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white transition">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-3">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shipping" className="hover:text-white transition">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-white transition">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link to="/payment" className="hover:text-white transition">
                  Payment Methods
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className="text-white font-semibold mb-3">
              Subscribe to our Newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-3">
              Get updates about new products, offers, and promotions.
            </p>
            <form className="w-full flex flex-col gap-3">
              {/* Email input */}
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-white text-sm shadow-sm placeholder-gray-400 transition"
              />

              {/* Subscribe button */}
              <Button size="sm" className="cursor-pointer">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 border-t border-gray-700 py-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Bag. All rights reserved.
        </div>
      </footer>
  );
};

export default Footer;
