import SidebarProductCard from "./SidebarProductCard";
import { useGetProductsQuery } from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";

const SidebarLatestProduct = () => {
  const { data, isLoading, isError, refetch } = useGetProductsQuery({ limit: 4, sort: '-createdAt' });

  const products = data?.data?.data || []; 

  return (
    <div className="border border-base-200 rounded-sm">
      {/* Title */}
      <h3 className="text-lg font-semibold mb-3 border-b border-base-300 p-2">
        Latest Products
      </h3>

      {/* Loading */}
      {isLoading && (
        <Skeleton height="h-16" count={4} sectionClass="space-y-2"/>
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

      {/* Product List */}
      <div className="flex flex-col gap-2">
        {products.map((product) => (
          <SidebarProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default SidebarLatestProduct;