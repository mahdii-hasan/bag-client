import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaFire } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const FeatureProductItems = [
  {
    id: 1,
    title: "Modern Accent Chair",
    price: 15.9,
    image:
      "https://i.pinimg.com/736x/37/ed/d8/37edd82ef385e0e33bcddbdd885152be.jpg",
    available: 23,
    sold: 33,
    discount: "70%",
  },
  {
    id: 2,
    title: "Minimal Ceramic Vase",
    price: 15.9,
    image:
      "https://i.pinimg.com/736x/f4/3d/13/f43d13466f2e68001ef647703aa88822.jpg",
    available: 21,
    sold: 39,
    discount: "70%",
  },
  {
    id: 3,
    title: "Modern Accent Chair",
    price: 15.9,
    image:
      "https://i.pinimg.com/736x/37/ed/d8/37edd82ef385e0e33bcddbdd885152be.jpg",
    available: 23,
    sold: 33,
    discount: "70%",
  },
];

const FeatureProduct = () => {
  return (
    <div className="relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FaFire className="text-error" /> Hot Deals
        </h2>

        {/* Navigation Buttons */}
        <div className="flex gap-2">
          <button className="btn btn-sm btn-circle prev-btn">
            <FiChevronLeft />
          </button>
          <button className="btn btn-sm btn-circle next-btn">
            <FiChevronRight />
          </button>
        </div>
      </div>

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
        {FeatureProductItems.map((item) => {
          const total = item.available + item.sold;
          const percent = (item.sold / total) * 100;

          return (
            <SwiperSlide key={item.id}>
              {/* Card */}
              <div className="flex items-stretch bg-base-100 shadow-lg border border-base-200 rounded-md overflow-hidden">
                {/* Image  */}
                <div className="w-40 relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 right-2 badge badge-error">
                    {item.discount}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between flex-1 px-3 py-4">
                  <div>
                    <h3 className="font-semibold text-sm">{item.title}</h3>

                    <p className="text-error font-bold text-lg">
                      ${item.price}
                    </p>

                    {/* Progress */}
                    <div className="mt-2">
                      <progress
                        className="progress progress-error w-full"
                        value={percent}
                        max="100"
                      ></progress>

                      <div className="flex justify-between text-xs mt-1">
                        <span>Available: {item.available}</span>
                        <span>Sold: {item.sold}</span>
                      </div>
                    </div>
                  </div>

                  {/* Countdown */}
                  <div className="mt-3">
                    <p className="text-sm font-semibold">Hurry Up!</p>
                    <div className="flex gap-2 mt-1">
                      {["06", "12", "30", "45"].map((t, i) => (
                        <span
                          key={i}
                          className="bg-base-200 px-2 py-1 rounded text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default FeatureProduct;
