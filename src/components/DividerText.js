import React from "react";

export const DividerText = ({ text = "" }) => {
  return (
    <div className="flex items-center gap-1">
      <div
        aria-hidden="true"
        className="w-full border-t border-gray-300 dark:border-white/15"
      />
      <div className="relative flex justify-center text-nowrap">
        <span className="bg-white px-2 text-xs text-gray-500 dark:bg-gray-900 dark:text-gray-400">
          {text}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="w-full border-t border-gray-300 dark:border-white/15"
      />
    </div>
  );
};
