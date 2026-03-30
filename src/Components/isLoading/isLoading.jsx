import React from "react";

export default function IsLoading({ fullScreen = true, text = "Loading..." }) {
    return (
        <div
            className={`${fullScreen
                    ? "fixed inset-0 bg-black/40 backdrop-blur-sm"
                    : "w-full h-full"
                } flex items-center justify-center z-50`}
        >
            <div className="flex flex-col items-center gap-4">
                {/* Spinner */}
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

                {/* Text */}
                <p className="text-white text-lg font-medium">{text}</p>
            </div>
        </div>
    );
}
