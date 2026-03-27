import React from "react";
import PromoCard from "./PromoCart";
import {
  useGetProductsQuery,
  useGetPromotionsQuery,
} from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";
import Error from "../layout/Error";

const HeroPromoSection = () => {
  // Promotions query
  const {
    data: promotionData,
    isLoading: promotionLoading,
    isError: promotionError,
  } = useGetPromotionsQuery({
    type: "hero",
    place: "homepage_start",
    status: true,
  });

  // Condition to decide whether to fetch products
  const shouldFetchProducts = promotionData?.data?.data?.length <= 0;

  // Products query (always called, but conditionally executed)
  const {
    data: productData,
    isLoading: productLoading,
    isError: productError,
  } = useGetProductsQuery(
    {
      limit: 2,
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
    <>
    {/* is Loading */}
      {finalLoading && !finalData && (
        <Skeleton
          count={2}
          sectionClass="flex gap-2 md:space-y-3 md:block"
          height="h-23 md:h-33 lg:h-43"
        />
      )}
      {/* is Error */}
      {finalError && <Error/>}

      {/* data found */}
      {finalData && !finalError &&<div className="flex *:w-1/2 gap-2 md:gap-3 md:flex-col md:*:w-full">
        {/* display from product */}
        {shouldFetchProducts && dataArray.map((promo, index) => <PromoCard key={index} title={promo?.title} subtitle={promo?.brand} image={promo.images[0]?.url} link={`product/${promo._id}`}/>)}

        {/* display form promotion */}
        {!shouldFetchProducts && dataArray.map((promo, index) => {
            if(promo.isTemplate ) return <PromoCard key={index} image={promo?.image?.url} link={promo?.actionUrl}/>

            if(!promo.isTemplate ) return <PromoCard key={index} title={promo?.title} subtitle={promo?.subTitle} image={promo?.image?.url} link={promo?.actionUrl}/>
        })}
        
      </div>}
    </>
  );
};

export default HeroPromoSection;
