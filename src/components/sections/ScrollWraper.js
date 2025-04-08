"use client";
import React, { useEffect } from "react";
import { ScrollAnimation } from "../common/ScrollAnimation";

export const ScrollWraper = ({ children }) => {
  useEffect(() => {
    ScrollAnimation();
  }, []);
  return <div>{children}</div>;
};
