import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  useGetProductsQuery,
  useGetPromotionsQuery,
} from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";
import Error from "../layout/Error";
import Button from "../ui/Button";
import { Link } from "react-router";

const BannerSlider = () => {
  // Promotions query
  const {
    data: promotionData,
    isLoading: promotionLoading,
    isError: promotionError,
  } = useGetPromotionsQuery({
    type: "slider",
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
      limit: 5,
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
      {/* isLoading */}
      {finalLoading && !finalData && (
        <Skeleton
          count={1}
          height="h-50 md:h-70 lg:h-90"
          className="overflow-hidden rounded-sm"
        />
      )}
      {/* isError */}
      {finalError && <Error />}

      {/* data found */}
      {finalData && !finalLoading && (
        <div className="w-full">
          <Swiper
            modules={[Pagination, Autoplay]}
            autoplay={{ delay: 4000 }}
            loop
            pagination={{ clickable: true }}
            className="h-50 md:h-70 lg:h-90 rounded-sm overflow-hidden"
          >
            {/* Slider data come from product */}

            {shouldFetchProducts &&
              dataArray.map((slide) => (
                <SwiperSlide key={slide._id}>
                  <div className="relative w-full h-full ">
                    {/* Background Image */}
                    <img
                      src={slide?.images[0]?.url}
                      alt={slide.title}
                      className="w-full h-full object-cover "
                    />

                    {/* Overlay (optional for readability) */}
                    <div className="absolute inset-0 bg-black/20"></div>

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center">
                      <div className="max-w-xl px-6 md:px-12 text-white">
                        {slide.brand && (
                          <p className="text-sm md:text-base mb-2 opacity-90">
                            {slide.brand}
                          </p>
                        )}

                        {slide.title && (
                          <h2 className="text-2xl md:text-4xl font-bold text-primary mb-3 line-clamp-2">
                            {slide.title}
                          </h2>
                        )}

                        {slide.description && (
                          <p className="text-sm md:text-base mb-4 opacity-90 line-clamp-1 md:line-clamp-2 lg:line-clamp-none">
                            {slide.description}
                          </p>
                        )}

                        <Link to={`product/${slide._id}`}>
                          <Button size="sm" className="cursor-pointer">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            {/* Slider data come from Promotion */}

            {!shouldFetchProducts &&
              dataArray.map((slide) => (
                <>
                  {/* promotion not template */}
                  {!slide?.isTemplate && (
                    <SwiperSlide key={slide._id}>
                      <div className="relative w-full h-full ">
                        {/* Background Image */}
                        <img
                          src={slide?.image?.url}
                          alt={slide.title}
                          className={`w-full h-full object-cover`}
                        />

                        {/* Overlay (optional for readability) */}
                        <div className="absolute inset-0 bg-black/20"></div>

                        {/* Content */}
                        <div className="absolute inset-0 flex items-center">
                          <div className="max-w-xl px-6 md:px-12 text-white">
                            {slide.subTitle && (
                              <p className="text-sm md:text-base mb-2 opacity-90">
                                {slide.subTitle}
                              </p>
                            )}

                            {slide.title && (
                              <h2 className="text-2xl md:text-4xl font-bold text-primary mb-3 line-clamp-2">
                                {slide.title}
                              </h2>
                            )}

                            {slide.description && (
                              <p className="text-sm md:text-base mb-4 opacity-90 line-clamp-1 md:line-clamp-2 lg:line-clamp-none">
                                {slide.description}
                              </p>
                            )}

                            <Link to={`slide.actionUrl`}>
                              <Button size="sm" className="cursor-pointer">
                                {slide.buttonText
                                  ? slide.buttonText
                                  : "View Details"}
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  )}
                  {/* promotion is template */}
                  {slide?.isTemplate && (
                    <SwiperSlide key={slide._id}>
                      <Link to={slide.actionUrl}>
                        <div className="relative w-full h-full cursor-pointer">
                          {/* Background Image */}
                          <img
                            src={slide?.image?.url}
                            alt={slide.title}
                            className="w-full h-full object-cover "
                          />
                        </div>
                      </Link>
                    </SwiperSlide>
                  )}
                </>
              ))}
          </Swiper>
        </div>
      )}
    </>
  );
};

export default BannerSlider;
