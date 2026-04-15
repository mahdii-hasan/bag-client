import {
  FaHeart,
  FaEye,
  FaShoppingCart,
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
} from "react-icons/fa";
import Button from "./Button";

const PrimaryProductCard = ({ product }) => {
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

  return (
    <div className="card bg-base-100 shadow-sm rounded-md overflow-hidden group">
      {/* Image Section */}
      <figure className="relative overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-50 object-cover transition-transform duration-300 group-hover:scale-110"
        />

        {/* Discount Badge */}
        {product.discountPrice && (
          <div className="absolute top-3 right-3 badge badge-error text-white px-3 py-2 text-xs font-semibold">
            {Math.round(
              ((product.price - product.discountPrice) / product.price) * 100,
            )}
            % off
          </div>
        )}
      </figure>

      {/* Content */}
      <div className="card-body p-2">
        {/* Category */}
        {product.category && (
          <p className="text-xs text-gray-400 uppercase">
            {product.category.name}
          </p>
        )}

        {/* Title */}
        <h2 className="text-sm font-medium text-gray-600 line-clamp-2">
          {truncate(product.title, 50)}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {renderStars(4.5)}
          <span className="text-xs text-gray-500">({4.5})</span>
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

        {/* Add to Cart */}
        <Button size="sm" className="cursor-pointer mt-2">
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default PrimaryProductCard;
