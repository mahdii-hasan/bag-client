import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import { FaFire } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useGetProductsQuery } from "../../redux/services/api";
import Skeleton from "../ui/Skeleton";
import Error from "./Error";
import Button from "../ui/Button";
import { Link } from "react-router";

const FeatureProduct = () => {
  const { isLoading, data, isError } = useGetProductsQuery({
    featured: true,
    limit: 5,
  });

  const dataArray = data?.data?.data || [];

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FaFire className="text-error" /> Hot Deals
        </h2>

        <div className="flex gap-2">
          <button className="btn btn-sm btn-circle prev-btn">
            <FiChevronLeft />
          </button>
          <button className="btn btn-sm btn-circle next-btn">
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* Loading */}
      {isLoading && !data && (
        <Skeleton count={2} height="h-45" sectionClass="flex gap-4" />
      )}

      {/* Error */}
      {isError && <Error />}

      {/* Slider */}
      {data && !isLoading && (
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          autoplay={{ delay: 3000 }}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          modules={[Autoplay, Navigation]}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
        >
          {dataArray.map((item) => {
            const total = (item?.stock || 0) + (item?.sold || 0);
            const percent = total ? (item.sold / total) * 100 : 0;

            const discountPercentage = item?.price
              ? Math.round(
                  ((item.price - item.discountPrice) / item.price) * 100,
                )
              : 0;

            return (
              <SwiperSlide key={item._id} className="flex">
                {/* Card */}
                <div className="grid grid-cols-[150px_1fr] w-full bg-base-100 border border-base-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-50">
                  {/* Image (FULL HEIGHT) */}
                  <div className="relative h-full">
                    <img
                      src={item.images?.[0]?.url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />

                    {/* Discount Badge */}
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {discountPercentage}% OFF
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between p-4">
                    {/* Top */}
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold line-clamp-2">
                        {item.title}
                      </h3>

                      {/* Price */}
                      <div className="flex items-center gap-2">
                        <span className="text-error font-bold text-lg">
                          ${item.discountPrice}
                        </span>
                        <span className="text-gray-400 line-through text-sm">
                          ${item.price}
                        </span>
                      </div>

                      {/* Progress */}
                      <div className="space-y-1">
                        <progress
                          className="progress progress-error w-full h-2"
                          value={percent}
                          max="100"
                        ></progress>

                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Available: {item?.stock}</span>
                          <span>Sold: {item?.sold}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom */}
                    <div className="pt-3">
                      <Link to={`product/${item?._id}`}>
                        <Button size="sm" className="w-fit cursor-pointer">
                          Grab the deal
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      )}
    </div>
  );
};

export default FeatureProduct;
