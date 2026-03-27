import React from "react";
import { useGetPromotionsQuery } from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";
import Error from "../layout/Error";
import { Link } from "react-router";

const ProductQualityBanner = () => {
  const { data, isLoading, isError } = useGetPromotionsQuery({
    type: "banner",
    place: "homepage_middle",
    status: true,
  });
  const dataArray = data?.data?.data || [];

  return (
    <>
      {isLoading && <Skeleton count={1} height="h-40" />}
      {isError && <Error />}
      {dataArray[0] && !isError &&  <Link to={dataArray[0]?.actionUrl}>
              <div className="relative w-full h-40 rounded-sm overflow-hidden group mb-3">
                {/* Background Image */}
                <img
                  src={dataArray[0]?.image?.url}
                  alt="banner"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Dark Overlay */}
                {(dataArray[0]?.title || dataArray[0]?.description) && (
                  <div className="absolute inset-0 bg-black/50"></div>
                )}

                {/* Content */}
                {(dataArray[0]?.title || dataArray[0]?.description) && (
                  <div className="absolute inset-0 flex flex-col justify-center px-4 text-white">
                    {dataArray[0]?.title && (
                      <h2 className="text-lg md:text-xl font-bold mb-1 line-clamp-3">
                        {dataArray[0]?.title}
                      </h2>
                    )}
                    {dataArray[0]?.description && (
                      <p className="text-sm text-gray-200 mb-3 line-clamp-4">
                        {dataArray[0]?.description}
                      </p>
                    )}

                    <div className="inline-block w-fit px-4 py-2 bg-primary text-white text-sm rounded-md hover:bg-primary/90 transition">
                      Shop Now
                    </div>
                  </div>
                )}
              </div>
            </Link>
      }
    </>
  );
};

export default ProductQualityBanner;
