import { Link } from "react-router"; // ✅ react-router-dom
import { FaArrowRight, FaBoxOpen } from "react-icons/fa";
import ProductCard from "../ui/ProductCard";
import { useGetProductsQuery } from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";
import { useEffect } from "react";
import { toast } from "react-hot-toast";
import Error from "./Error";

const NewArrivalsProduct = ({ title = "New Arrivals", link = "/shop" }) => {
  const { isLoading, data, isError, error, refetch } = useGetProductsQuery();

  // ✅ Safely extract products array
  const products = data?.data?.data;
  const first8Products = Array.isArray(products) ? products.slice(0, 8) : [];

  // ✅ Toast for errors (prevent duplicates)
  useEffect(() => {
    if (isError) {
      toast.error("Failed to load products", { id: "products-error" });
    }
  }, [isError, error]);

  return (
    <div>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg md:text-2xl font-bold text-gray-800">
            {title}
          </h2>
          <div className="w-12 h-0.5 bg-primary mt-1"></div>
        </div>

        <Link
          to={link}
          className="flex items-center gap-2 text-sm font-medium text-primary hover:underline transition"
        >
          Shop More
          <FaArrowRight size={12} />
        </Link>
      </div>

      {/* Loading */}
      {isLoading && (
        <Skeleton
          count={8}
          height="h-90"
          sectionClass="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-5"
        />
      )}

      {/* Error */}
      {isError && (
        <Error
          icon={<FaBoxOpen size={28} />}
          message="Failed to load products"
          refetch={refetch}
          isFetching={isLoading}
        />
      )}

      {/* Success */}
      {!isLoading && !isError && first8Products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-5">
          {first8Products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        // ✅ Show fallback if no products
        !isLoading &&
        !isError && (
          <p className="text-center text-gray-500 mt-4">
            No products available.
          </p>
        )
      )}
    </div>
  );
};

export default NewArrivalsProduct;
