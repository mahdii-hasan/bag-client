import {
  FaGift,
  FaTags,
  FaMedal,
  FaUsers,
} from "react-icons/fa";

const SidebarFeatures = () => {
  const features = [
    {
      icon: <FaGift />,
      title: "Daily Deals",
      desc: "Exclusive discounts every day",
    },
    {
      icon: <FaTags />,
      title: "Best Prices",
      desc: "Guaranteed competitive pricing",
    },
    {
      icon: <FaMedal />,
      title: "Top Quality",
      desc: "Carefully curated products",
    },
    {
      icon: <FaUsers />,
      title: "Trusted by 10K+",
      desc: "Happy customers worldwide",
    },
  ];

  return (
    <div className="rounded-sm border border-base-200">
      {/* Title */}
      <h3 className="text-lg font-semibold mb-2 p-2 border-b border-base-300">
        Why Choose Us
      </h3>

      {/* Feature List */}
      <div className="flex flex-col gap-3">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 border border-gray-100 hover:border-b-primary hover:shadow-sm transition group"
          >
            {/* Icon */}
            <div className="text-primary text-lg bg-primary/10 p-2 rounded-md group-hover:scale-110 transition">
              {item.icon}
            </div>

            {/* Text */}
            <div>
              <h4 className="text-sm font-semibold text-gray-800 group-hover:text-primary transition">
                {item.title}
              </h4>
              <p className="text-xs text-gray-500">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SidebarFeatures;