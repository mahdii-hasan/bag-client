import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import Button from "../ui/Button";

const Error = ({
  icon,
  title = "Oops! Something went wrong",
  message = "Something went wrong. Please try again.",
  refetch,
  isFetching = false,
}) => {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center py-12 border border-gray-200 rounded-xl bg-base-100 shadow-sm text-center"
    >
      {/* Icon */}
      <div className="bg-red-100 text-red-500 p-4 rounded-full mb-4">
        {icon || <FaExclamationTriangle size={26} />}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-700 mb-1">
        {title}
      </h3>

      {/* Message */}
      <p className="text-sm text-gray-500 mb-4 max-w-xs">
        {message}
      </p>

      {/* Action */}
      {refetch && (
        <Button
          size="sm"
          onClick={refetch}
          disabled={isFetching}
          className="cursor-pointer"
        >
          {isFetching ? "Retrying..." : "Try Again"}
        </Button>
      )}
    </div>
  );
};

export default Error;