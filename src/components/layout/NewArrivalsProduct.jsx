import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";

const NewArrivalsProduct = ({
  title = "New Arrivals",
  link = "/shop",
}) => {
  return (
    <div className="flex items-center justify-between mb-4">
      
      {/* LEFT TITLE */}
      <div>
        <h2 className="text-lg md:text-2xl font-bold text-gray-800">
          {title}
        </h2>
        <div className="w-12 h-[2px] bg-primary mt-1"></div>
      </div>

      {/* RIGHT LINK */}
      <Link
        to={link}
        className="flex items-center gap-2 text-sm font-medium text-primary hover:underline transition"
      >
        Shop More
        <FaArrowRight size={12} />
      </Link>
    </div>
  );
};

export default NewArrivalsProduct;