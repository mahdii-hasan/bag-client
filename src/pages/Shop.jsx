import { useState } from "react";
import { FiFilter, FiSearch } from "react-icons/fi";
import {
  useGetProductsQuery,
  useGetCategoriesQuery,
} from "../redux/services/api";
import PrimaryProductCard from "../components/ui/PrimaryProductCard";
import Skeleton from "../components/ui/Skeleton";
import Error from "../components/layout/Error";
const Shop = () => {
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    category: "",
    sort: "-createdAt",
  });
  

  const { data, isLoading, isError, error, refetch, isFetching } =
    useGetProductsQuery({
      page,
      limit: 10,
      ...filters,
    });

  const { data: categoryData } = useGetCategoriesQuery();

  const products = data?.data?.data || [];
  const totalPages = data?.data?.meta?.totalPages || 1;
  const categories = categoryData?.data || [];

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    setPage(1);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 🔥 BANNER */}
      <div className="relative h-42 md:h-60">
        <img
          src="https://i.pinimg.com/736x/1c/8d/89/1c8d892f1f1baa6f52c1f80dd86e4842.jpg"
          alt="Shop Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-5xl font-bold">
            Shop Collection
          </h1>
        </div>
      </div>

      {/* 🔥 FILTER BAR */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Left */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-gray-600">
              <FiFilter />
              <span className="text-sm font-medium">Filter</span>
            </div>

            {/* Category */}
            <select
              className="px-3 py-2 rounded-md border text-sm focus:outline-none"
              onChange={(e) => handleFilterChange("category", e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>

          </div>

          {/* Right */}
          <div className="flex items-center gap-3">

            {/* Sort */}
            <select
              className="px-3 py-2 rounded-md border text-sm focus:outline-none"
              onChange={(e) => handleFilterChange("sort", e.target.value)}
            >
              <option value="-createdAt">Newest</option>
              <option value="price">Price ↑</option>
              <option value="-price">Price ↓</option>
            </select>
          </div>
        </div>
      </div>

      {/* 🔥 PRODUCTS */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {isLoading ? (
          <Skeleton
            count={10}
            height="h-70"
            sectionClass="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
          />
        ) : isError ? (
          <Error
            message={error?.data?.message || "Failed to load products"}
            refetch={refetch}
            isFetching={isFetching}
          />
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-5xl mb-4">🛍️</div>
            <h3 className="text-lg font-semibold text-gray-700">
              No Products Found
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Try changing filters or search keyword
            </p>

            <button
              onClick={() => {
                setFilters({
                  search: "",
                  category: "",
                  minPrice: "",
                  maxPrice: "",
                  sort: "-createdAt",
                });
                setPage(1);
              }}
              className="btn btn-sm btn-outline rounded-full"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {products.map((product) => (
                <PrimaryProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-10 gap-2 flex-wrap">
              <button
                disabled={page === 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="btn btn-sm rounded-full"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`btn btn-sm rounded-full ${
                    page === p ? "btn-primary" : "btn-outline"
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                disabled={page === totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="btn btn-sm rounded-full"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Shop;
