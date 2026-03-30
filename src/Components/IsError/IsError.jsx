import React from "react";
import { Link } from "react-router-dom";

export default function IsError({
  message = "Something went wrong.",
  fullScreen = true,
  onRetry,
}) {
  return (
    <div
      className={`${
        fullScreen
          ? "fixed inset-0 bg-black/50 backdrop-blur-sm"
          : "w-full"
      } flex items-center justify-center z-50`}
    >
      <div className="bg-slate-800 p-8 rounded-2xl shadow-xl text-center max-w-md w-full border border-red-500/30">
        
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
            <i className="fa-solid fa-triangle-exclamation text-3xl text-red-500"></i>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-white mb-2">
          Oops!
        </h2>

        {/* Message */}
        <p className="text-gray-300 mb-6">{message}</p>

        {/* Retry Button */}
        { (
          <Link
          to={"/"}
            
            className="px-5 py-2 bg-red-600 hover:bg-red-700 transition rounded-lg text-white font-medium"
          >
            Go to Home
          </Link>
        )}
      </div>
    </div>
  );
}
