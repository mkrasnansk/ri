"use client";

import { useEffect } from "react";
import { ScrollAnimation } from "./../common/ScrollAnimation";

const ScrollbarProgressModule = () => {
  useEffect(() => {
    ScrollAnimation();
  }, []);

  return (
    <div>
      <div className="fixed z-[99999999] top-0 right-0 w-1 h-full bg-green-950 max-[992px]:hidden">
        <div className="w-1 h-0 bg-green-400" />
      </div>
      <div className="mil-progress-track">
        <div className="mil-progress" />
      </div>
    </div>
  );
};
export default ScrollbarProgressModule;
