import SidebarProductCard from "./SidebarProductCard";
import { useGetProductsQuery } from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";

const SidebarLatestProduct = () => {
  const { data, isLoading } = useGetProductsQuery();

  const products = data?.data?.data || [];
  const latestProducts = products.slice(0, 4); // ✅ only 4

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

      {/* Product List */}
      <div className="flex flex-col gap-2">
        {latestProducts.map((product) => (
          <SidebarProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default SidebarLatestProduct;