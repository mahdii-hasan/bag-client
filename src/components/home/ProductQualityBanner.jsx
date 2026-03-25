import React from "react";

const ProductQualityBanner = () => {
  return (
    <div className="card bg-base-100 image-full w-full h-40 shadow-sm overflow-hidden">
  <figure>
    <img
    className="w-full"
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body text-center">
    <h2 className="card-title justify-center">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-center">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
  );
};

export default ProductQualityBanner;
