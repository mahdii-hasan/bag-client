import { Link } from "react-router";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

const SecondaryProductCard = ({ product }) => {
  const truncate = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<FaStar key={i} className="text-yellow-500" />);
      } else if (i - rating < 1) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-500" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-500" />);
      }
    }
    return stars;
  };

  const discountPercent =
    product.discountPrice && product.price
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  return (
    <Link
      to={`/product/${product._id}`}
      className="block bg-base-100 border border-base-300 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 group"
    >
      {/* Image */}
      <div className="relative w-full h-35 md:h-45 bg-gray-100 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {discountPercent > 0 && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
            {discountPercent}% OFF
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col gap-2">
        {/* Category */}
        {product.category && (
          <p className="text-xs text-gray-400 uppercase">{product.category.name}</p>
        )}

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-700 line-clamp-2">
          {truncate(product.title, 60)}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {renderStars(product.rating || 4.5)}
          <span className="text-xs text-gray-500">({product.rating || 4.5})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-error">
            ${product.discountPrice}
          </span>
          {product.price && (
            <span className="text-sm line-through text-gray-400">
              ${product.price}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default SecondaryProductCard;