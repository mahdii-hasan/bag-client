import React from "react";
import { Link } from "react-router";

const PromoCard = ({ title, subtitle, image, link }) => {
  return (
    <Link to={link}>
      <div className="card card-side rounded-sm bg-base-200 shadow-sm overflow-hidden h-23 md:h-33 lg:h-43 w-full">
        {/* Left Content */}
        {(title || subtitle) && (
          <div className="flex flex-col justify-center p-2 md:p-4 lg:p-6 w-1/2">
            {title && <p className="text-md md:text-sm text-orange-500 font-semibold mb-0.5 md:mb-1 line-clamp-1">
              {title}
            </p>}

            {subtitle && <h2 className="text-md md:text-xl font-semibold text-gray-800 mb-0.5 md:mb-1 hidden md:block line-clamp-1">
              {subtitle}
            </h2>}
          </div>
        )}

        {/* Right Image */}
        <figure className={`${(title || subtitle) ? 'w-1/2' : "w-full"} bg-gray-100 flex items-center justify-center`}>
          <img src={image} alt="product" className="h-full object-cover" />
        </figure>
      </div>
    </Link>
  );
};

export default PromoCard;
