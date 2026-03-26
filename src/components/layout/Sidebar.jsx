import React from "react";
import Categories from "../home/categories";
import SidebarProductBanner from "../home/SidebarProductBanner";
import SidebarLatestProduct from "../home/SidebarLatestProduct";
import SidebarFeature from "../home/SidebarFeatures";

const sidebar = () => {
  return (
    <div className="w-full space-y-3 lg:space-y-5">
      <Categories />
      <div className="lg:hidden">
        <SidebarLatestProduct/>
      </div>
      <div className="w-full space-y-3 lg:space-y-5 hidden lg:block">
        <SidebarProductBanner/>
        <SidebarLatestProduct/>
        <SidebarFeature/>
      </div>
    </div>
  );
};

export default sidebar;
