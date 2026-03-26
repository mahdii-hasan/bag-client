import { Link } from "react-router";

const SidebarProductCard = ({ product }) => {
    
  const discount =
    product?.price && product?.discountPrice
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  return (
    <Link
      to={`/product/${product._id}`}
      className="flex items-center gap-2 p-2 rounded-sm hover:bg-gray-200 transition group w-full"
    >
      {/* Product Image */}
      <div className="w-16 h-16 rounded-sm overflow-hidden bg-gray-200 flex-shrink-0">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col">
        <h4 className="text-sm font-medium text-gray-800 line-clamp-1 group-hover:text-primary transition">
          {product.title}
        </h4>

        {product.category && <p className="text-xs text-gray-500">
          {product.category.name || "Category"}
        </p>}

        {/* Discount */}
        {discount > 0 && (
          <span className="text-xs text-red-500 font-semibold">
            {discount}% OFF
          </span>
        )}
      </div>
    </Link>
  );
};

export default SidebarProductCard;