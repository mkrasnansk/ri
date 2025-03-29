"use client";

import { useEffect } from "react";
import { ScrollAnimation } from "./../common/ScrollAnimation";

const ScrollbarProgressModule = () => {
  useEffect(() => {
    ScrollAnimation();
  }, []);

  return (
    <div className="mil-progress-track">
      <div className="mil-progress" />
    </div>
  );
};
export default ScrollbarProgressModule;
