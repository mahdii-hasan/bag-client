import { useState, useEffect } from "react";

const NetworkBanner = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [show, setShow] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setTimeout(() => setShow(false), 1500);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShow(true);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleRetry = () => {
    if (navigator.onLine) {
      setIsOnline(true);
      setShow(false);
    }
  };

  if (!show) return null;

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 flex justify-center px-4 transition-all duration-500 ${
        isOnline ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mt-4 w-full max-w-3xl rounded-2xl backdrop-blur-xl bg-white/70 shadow-lg border border-gray-200 px-4 py-3 flex items-center justify-between gap-3">

        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-primary text-red-600 text-lg">
            📡
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">
              No Internet Connection
            </p>
            <p className="text-xs text-gray-500">
              Please check your network
            </p>
          </div>
        </div>

        {/* Right */}
        <button
          onClick={handleRetry}
          className="text-sm px-3 py-1.5 rounded-lg bg-primary text-white hover:bg-primary/90 transition"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default NetworkBanner;