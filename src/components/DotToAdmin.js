"use client";
import Link from "next/link";
import React from "react";

export const DotToAdmin = () => {
  return (
    <Link href={"/admin"}>
      <div className="h-3 w-3 rounded-full bg-neutral-500"></div>
    </Link>
  );
};
