import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    id: 1,
    title: "Office Furniture",
    heading: "SALE UP TO 50% OFF",
    desc: "Transform your home with modern furniture",
    btn: "Shop Now",
    image: "https://i.pinimg.com/736x/f4/3d/13/f43d13466f2e68001ef647703aa88822.jpg",
  },
  {
    id: 2,
    title: "Modern Chair",
    heading: "NEW COLLECTION 2026",
    desc: "Comfort meets design",
    btn: "Explore Now",
    image: "https://i.pinimg.com/736x/37/ed/d8/37edd82ef385e0e33bcddbdd885152be.jpg",
  },
];

const BannerSlider = () => {
  return (
    <div className="w-full">
      <Swiper
        modules={[Pagination, Autoplay]}
        autoplay={{ delay: 4000 }}
        loop
        pagination={{ clickable: true }}
        className="h-50 md:h-70 lg:h-90 rounded-sm overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full ">
              
              {/* Background Image */}
              <img
                src={slide.image}
                alt=""
                className="w-full h-full object-cover "
              />

              {/* Overlay (optional for readability) */}
              <div className="absolute inset-0 bg-black/20"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-xl px-6 md:px-12 text-white">
                  
                  <p className="text-sm md:text-base mb-2 opacity-90">
                    {slide.title}
                  </p>

                  <h2 className="text-2xl md:text-4xl font-bold text-primary mb-3">
                    {slide.heading}
                  </h2>

                  <p className="text-sm md:text-base mb-4 opacity-90">
                    {slide.desc}
                  </p>

                  <button className="bg-primary hover:bg-orange-600 px-5 py-2 rounded text-white font-medium transition">
                    {slide.btn}
                  </button>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;