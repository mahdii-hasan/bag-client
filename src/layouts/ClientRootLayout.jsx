import React from "react";
import { Outlet } from "react-router";
import { Toaster } from "react-hot-toast";
import NetworkBanner from "../components/ui/NetworkBanner";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import PreFooter from "../components/layout/PreFooter";

const ClientRootLayout = () => {
  return (
    <>
      {/* ✅ Global Toast Notifications */}
      <Toaster position="top-right" />
      {/* header section */}

      <header>
        <Navbar />
        {/* ✅ Global Offline Banner */}
        <NetworkBanner />
      </header>

      {/* Render route content */}
      <Outlet />
      {/* footer section */}
      
      <footer>
        <PreFooter />
        <Footer />
      </footer>
    </>
  );
};

export default ClientRootLayout;
