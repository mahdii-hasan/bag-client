import React from "react";
import { Link } from "react-router";

const SidebarProductBanner = () => {
  return (
    <div className="relative w-full h-70 rounded-sm overflow-hidden group">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1521334884684-d80222895322"
        alt="banner"
        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-4 text-white">
        <h2 className="text-lg md:text-xl font-bold mb-1">New Collection</h2>
        <p className="text-sm text-gray-200 mb-3">
          Discover the latest trends and styles
        </p>

        <Link
          to="/shop"
          className="inline-block w-fit px-4 py-2 bg-primary text-white text-sm rounded-md hover:bg-primary/90 transition"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default SidebarProductBanner;
