import React from 'react';

const PromoCard = ({
  title = "Sofa",
  subtitle = "FUTURED DESIGN",
  discount = "25% OFF",
  image = "https://i.pinimg.com/736x/f4/3d/13/f43d13466f2e68001ef647703aa88822.jpg",
}) => {
  return (
    <div className="card card-side rounded-sm bg-base-200 shadow-sm overflow-hidden h-23 md:h-33 lg:h-43 w-full">
      
      {/* Left Content */}
      <div className="flex flex-col justify-center p-2 md:p-4 lg:p-6 w-1/2">
        <p className="text-md md:text-sm text-orange-500 font-semibold mb-0.5 md:mb-1">
          {title}
        </p>

        <h2 className="text-md md:text-xl font-semibold text-gray-800 mb-0.5 md:mb-1 hidden md:block">
          {subtitle}
        </h2>

        <p className="text-sm text-gray-500">
          {discount}
        </p>
      </div>

      {/* Right Image */}
      <figure className="w-1/2 bg-gray-100 flex items-center justify-center">
        <img
          src={image}
          alt="product"
          className="h-full object-cover"
        />
      </figure>
    </div>
  );
};

export default PromoCard;