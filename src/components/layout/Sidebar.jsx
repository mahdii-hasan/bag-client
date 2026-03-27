import React from "react";
import Categories from "../home/categories";
import SidebarProductBanner from "../home/SidebarProductBanner";
import SidebarLatestProduct from "../home/SidebarLatestProduct";
import SidebarFeature from "../home/SidebarFeatures";
import { useGetProductsQuery, useGetPromotionsQuery } from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";
import Error from "./Error";

const sidebar = () => {
  // Promotions query
    const {data: promotionData,isLoading: promotionLoading,isError: promotionError,} = useGetPromotionsQuery({
      type: "sidebar",
      place: "sidebar_left",
      status: true,
    });
  
    // Condition to decide whether to fetch products
    const shouldFetchProducts = promotionData?.data?.data?.length <= 0;
  
    // Products query (always called, but conditionally executed)
    const {data: productData,isLoading: productLoading,isError: productError,} = useGetProductsQuery(
      {
        limit: 1,
        sort: "-createdAt",
      },
      {
        skip: !shouldFetchProducts,
      },
    );
  
    // Optional: choose final data
    const finalData = shouldFetchProducts ? productData : promotionData;
    const finalLoading = shouldFetchProducts ? productLoading : promotionLoading;
    const finalError = shouldFetchProducts ? productError : promotionError;
    const dataArray = finalData?.data?.data || [];
    
  return (
    <div className="w-full space-y-3 lg:space-y-5">
      <Categories />
      <div className="lg:hidden">
        <SidebarLatestProduct/>
      </div>
      <div className="w-full space-y-3 lg:space-y-5 hidden lg:block">
        {/* sidebar banner section start*/}
        {finalLoading && !finalData && <Skeleton count={1} height="h-70" className="rounded-sm"/>}
        {finalError && <Error/>}
        {/* display form product */}
        {finalData && shouldFetchProducts && <SidebarProductBanner title={dataArray[0]?.title} description={dataArray[0]?.description} image={dataArray[0]?.images[0]?.url} link={`product/${dataArray[0]?._id}`}/>}
        {/* display form promotion */}
        {finalData && !shouldFetchProducts && <SidebarProductBanner title={dataArray[0]?.title} description={dataArray[0]?.description} image={dataArray[0]?.image?.url} link={dataArray[0]?.actionUrl}/>}

        {/* sidebar banner section end */}
        <SidebarLatestProduct/>
        <SidebarFeature/>
      </div>
    </div>
  );
};

export default sidebar;
