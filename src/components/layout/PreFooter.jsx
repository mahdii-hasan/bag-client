import React from "react";
import { FaShippingFast, FaHeadset, FaLock, FaCheckCircle } from "react-icons/fa";

const PreFooter = () => {
  return (
    <section className="bg-base-200 text-gray-900 py-3 md:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8 text-center md:text-left">
        {/* Free Shipping */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <FaShippingFast className="text-primary mb-2" size={32} />
          <h4 className="font-semibold text-lg">Free Shipping</h4>
          <p className="text-sm text-gray-700">On all orders over $50</p>
        </div>

        {/* 24/7 Support */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <FaHeadset className="text-primary mb-2" size={32} />
          <h4 className="font-semibold text-lg">24/7 Support</h4>
          <p className="text-sm text-gray-700">We are here to help anytime</p>
        </div>

        {/* Secure Payments */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <FaLock className="text-primary mb-2" size={32} />
          <h4 className="font-semibold text-lg">Secure Payments</h4>
          <p className="text-sm text-gray-700">Your data is safe with us</p>
        </div>

        {/* Quality Products */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <FaCheckCircle className="text-primary mb-2" size={32} />
          <h4 className="font-semibold text-lg">Quality Products</h4>
          <p className="text-sm text-gray-700">Best products guaranteed</p>
        </div>
      </div>
    </section>
  );
};

export default PreFooter;
