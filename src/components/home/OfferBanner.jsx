import { FaTag } from "react-icons/fa";

const OfferBanner = () => {
  return (
    <div className="w-full bg-base-200 border-b border-base-300 rounded-sm">
      <div className="container mx-auto flex items-center justify-between px-2 md:px-4 py-2 text-xs md:text-sm">
        
        {/* LEFT BADGE */}
        <div className="flex items-center">
          <div className="flex items-center gap-2 bg-secondary text-secondary-content px-3 py-1 rounded-r-full font-medium">
            <FaTag />
            <span>Gift Special</span>
          </div>
        </div>

        {/* CENTER TEXT */}
        <p className="hidden md:block text-gray-600 text-center flex-1 mx-4">
          Shop new offers & get every single day on weekends – Use Coupon code: 
          <span className="text-primary font-semibold ml-1">
            Happy2027
          </span>
        </p>

        {/* RIGHT BUTTON */}
        <button className="bg-secondary hover:bg-orange-600 text-white px-3 py-1 rounded text-xs md:text-sm transition">
          Get Coupon
        </button>
      </div>
    </div>
  );
};

export default OfferBanner;