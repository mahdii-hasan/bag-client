import React from "react";
import { useGetCategoriesQuery } from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";
import { Link } from "react-router";

const Categories = () => {
  const { data, isLoading, isError } = useGetCategoriesQuery();

  // handle API response structure safely
  const categories = data?.data || data || [];

  return (
    <div className="max-h-90 overflow-y-auto custom-scroll rounded-sm">
      {/* Header */}
      <div className="px-3 py-2 bg-primary text-primary-content font-semibold sticky top-0 z-10">
        All Categories
      </div>

      <div className="py-2">
        {isLoading && <Skeleton count={5} height="h-6" sectionClass="space-y-2"/>}

        {isError && (
          <p className="text-red-500 text-sm">Failed to load categories</p>
        )}

        {!isLoading &&
          !isError &&
          categories.length > 0 &&
          categories.map((category, index) => (
            <Link
              key={category._id || index}
              to={`/category/${category.slug || category.name}`}
              className="block px-3 py-2 rounded hover:bg-base-200 transition text-sm"
            >
              {category.name || category}
            </Link>
          ))}
      </div>
    </div>
  );
};

export default Categories;
